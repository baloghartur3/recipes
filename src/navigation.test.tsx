// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import {afterEach,expect,it,vi} from 'vitest';
import {cleanup,render,screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import {formatQuantity} from './logic';

afterEach(()=>{cleanup();vi.restoreAllMocks()});

it('returns to the same scroll position in the recipe list',async()=>{
  const scrollTo=vi.spyOn(window,'scrollTo').mockImplementation(()=>{});
  const user=userEvent.setup();
  render(<App/>);
  await user.click((await screen.findAllByRole('button',{name:'Receptek'}))[0]);
  vi.spyOn(window,'scrollY','get').mockReturnValue(1234);
  await user.click(screen.getByRole('button',{name:'Choux craquelin megnyitása'}));
  expect(scrollTo).toHaveBeenLastCalledWith(0,0);
  expect(screen.queryByText('Átírási megjegyzések')).toBeNull();
  await user.click(screen.getByRole('button',{name:'Vissza a receptekhez'}));
  expect(scrollTo).toHaveBeenLastCalledWith(0,1234);
});
it('shows and scales quantity ranges',()=>{
  const cream={id:'x',name:'tejszínhab',quantity:50,quantityMax:100,unit:'g'};
  expect(formatQuantity(cream,1)).toBe('50–100 g');
  expect(formatQuantity(cream,2)).toBe('100–200 g');
});
