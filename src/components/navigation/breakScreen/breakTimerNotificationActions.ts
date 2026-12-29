import store from '../../../store';
import {addBreakTime} from '../../../store/currentTrainingSlice';
import {BREAK_EXTRA_TIME} from '../../../hooks/useBreakTimer';

export async function handleAddBreakTimeAction() {
    store.dispatch(addBreakTime(BREAK_EXTRA_TIME));
}
