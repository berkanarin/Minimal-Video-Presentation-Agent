import {createTake} from '../../lib/take.mjs';
import {ACTS,LEAD,TAIL} from './timeline.js';
export const createFilm=figures=>createTake(figures,{acts:ACTS,lead:LEAD,tail:TAIL});
