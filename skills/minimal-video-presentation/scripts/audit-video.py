"""Optional encoded-video motion audit. Requires Python 3 and opencv-python.
Measurements flag passages to inspect; they are not a creative-quality score.
"""
import argparse,json
from pathlib import Path
import cv2

def inspect(filename,threshold,ignore_bottom):
 cap=cv2.VideoCapture(str(filename))
 if not cap.isOpened():raise ValueError(f'Cannot open {filename.name}')
 fps=cap.get(cv2.CAP_PROP_FPS);values=[];previous=None;count=0;run=0;longest=0;runs=[]
 while True:
  ok,frame=cap.read()
  if not ok:break
  frame=frame[:max(1,frame.shape[0]-ignore_bottom)]
  current=cv2.cvtColor(cv2.resize(frame,(320,180),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY)
  if previous is not None:
   delta=float(cv2.absdiff(current,previous).mean());values.append(delta)
   if delta<threshold:run+=1;longest=max(longest,run)
   elif run:
    if run/fps>=.5:runs.append({'from':round((count-run)/fps,3),'to':round(count/fps,3),'seconds':round(run/fps,3)})
    run=0
  previous=current;count+=1
 cap.release()
 if not count or not fps:raise ValueError('Video has no decodable frames.')
 if run/fps>=.5:runs.append({'from':round((count-run)/fps,3),'to':round(count/fps,3),'seconds':round(run/fps,3)})
 return {'file':filename.name,'fps':fps,'frames':count,'duration':round(count/fps,3),'differenceThreshold':threshold,'ignoredBottomPixels':ignore_bottom,'meanFrameDifference':round(sum(values)/max(1,len(values)),4),'longestNearStillSeconds':round(longest/fps,3),'nearStillShare':round(sum(v<threshold for v in values)/max(1,len(values)),4),'quietRuns':runs,'motionBySecond':[round(sum(values[i:i+round(fps)])/len(values[i:i+round(fps)]),4) for i in range(0,len(values),round(fps))]}

def main():
 p=argparse.ArgumentParser();p.add_argument('video',type=Path);p.add_argument('--reference',type=Path);p.add_argument('--out',type=Path,required=True);p.add_argument('--intent',type=Path);p.add_argument('--threshold',type=float,default=.045);p.add_argument('--ignore-bottom',type=int,default=96);a=p.parse_args()
 report={'meaning':'Pixel-change evidence for review, not a design score. Compression, scale and sparse geometry affect these measurements.','current':inspect(a.video,a.threshold,a.ignore_bottom)}
 if a.reference:report['reference']=inspect(a.reference,a.threshold,a.ignore_bottom)
 if a.intent:
  intent=json.loads(a.intent.read_text(encoding='utf-8-sig'));report['declaredReadWindows']=intent.get('readWindows',[])
  for run in report['current']['quietRuns']:
   run['overlapsReading']=any(run['from']<w['read'][1] and run['to']>w['read'][0] for w in report['declaredReadWindows'])
 a.out.parent.mkdir(parents=True,exist_ok=True);a.out.write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
 print(json.dumps({key:{k:v[k] for k in ['duration','longestNearStillSeconds','nearStillShare']} for key,v in report.items() if key in ['current','reference']}))

if __name__=='__main__':main()
