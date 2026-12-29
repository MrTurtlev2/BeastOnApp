import {Easing, FadeInLeft, FadeInRight} from 'react-native-reanimated';

export type SlideDirection = 'left' | 'right';

const DURATION = 220;
const STAGGER = 35;
const MAX_STAGGERED_ITEMS = 5;

export const getSlideEntering = (direction: SlideDirection, index = 0) => {
    const animation = direction === 'left' ? FadeInLeft : FadeInRight;
    return animation
        .duration(DURATION)
        .delay(Math.min(index, MAX_STAGGERED_ITEMS) * STAGGER)
        .easing(Easing.out(Easing.cubic));
};
