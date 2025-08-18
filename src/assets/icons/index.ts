import showPassword from './show-password.svg';
import hidePassword from './hide-password.svg';
import loginIcon from './login_icon.svg';
import menuIcon from './menu.svg';
import backIcon from './back.svg';
import hotspot from './hotspot.svg';
import arrowDown from './arrow-down.svg';
import closeIcon from './close.svg';
import rightArrow from './right-arrow.svg';
import {SvgProps} from 'react-native-svg';

export const svgTitleComponentsMappings: {
  [key: string]: React.FC<SvgProps>;
} = {
  'show-password': showPassword,
  'hide-password': hidePassword,
  login_icon: loginIcon,
  menu_icon: menuIcon,
  back_icon: backIcon,
  hotspot: hotspot,
  arrow_down: arrowDown,
  close_icon: closeIcon,
  right_arrow: rightArrow,
};
