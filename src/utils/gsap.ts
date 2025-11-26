import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let pluginsRegistered = false;

export const registerGSAPPlugins = () => {
  if (pluginsRegistered) return;

  gsap.registerPlugin(ScrollTrigger, SplitText);
  pluginsRegistered = true;
};



