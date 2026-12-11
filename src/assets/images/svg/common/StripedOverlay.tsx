import Svg, {Defs, Path, Pattern, Rect} from 'react-native-svg';
import {StyleSheet} from 'react-native';
import {Colors} from '../../../../constants/Colors';

interface IStripedOverlay {
    strokeWidth?: number;
    opacity?: number;
}

const StripedOverlay = ({strokeWidth, opacity}: IStripedOverlay) => (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Defs>
            <Pattern id="stripes" width="12" height="12" patternUnits="userSpaceOnUse">
                <Path d="M -3 3 L 3 -3 M 0 12 L 12 0 M 9 15 L 15 9" stroke={Colors.pink} strokeWidth={strokeWidth ?? 2} />
            </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#stripes)" opacity={opacity ?? 0.65} />
    </Svg>
);
export default StripedOverlay;
