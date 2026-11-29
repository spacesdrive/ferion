// where everything sits in the drawer, in pixels from its top, for a given height and number of folders

// the folder lifted out of the drawer rests this far from the top, leaving room for its tab
export const RAISED_TOP = 36;
export const TAB_HEIGHT = 36;
// the widest gap between two folders standing in the drawer
const MAX_STEP = 18;

export interface DrawerLayout {
  frontHeight: number;
  cardHeight: number;
  // the top of the dark well behind the folders
  wellTop: number;
  restingTop: (index: number) => number;
}

export default function drawerLayout(height: number, count: number): DrawerLayout {
  const frontHeight = Math.min(140, Math.max(80, height * 0.2));
  const front = height - frontHeight;
  const room = front - 30 - 72 - height * 0.42;
  const step = count > 1 ? Math.max(4, Math.min(MAX_STEP, room / (count - 1))) : 0;
  const restingTop = (index: number) => front - 30 - (count - 1 - index) * step;

  return {
    frontHeight,
    cardHeight: Math.max(160, front - 30 - (count - 1) * step - 72),
    wellTop: restingTop(0) - 44,
    restingTop,
  };
}
