import { SvgColor } from 'src/components/svg-color';

const icon = (name: string) => (
  <SvgColor width="100%" height="100%" src={`/assets/icons/navbar/${name}.svg`} />
);

export const navData = [
  {
    title: 'Dashboard',
    path: '/home',
    icon: icon('ic-analytics'),
  },
  {
    title: 'User profile',
    path: '/profile',
    icon: icon('ic-user'),
  },
  /* {
    title: 'Energy Source Breakdown',
    path: '/source-breakdown',
    icon: icon('ic-poll'),
  }, */
];
