// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import {afterEach,describe,expect,it} from 'vitest';
import {cleanup,render,screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

afterEach(cleanup);

describe('recipe search',()=>{
  it('keeps the same focused search field while moving from home to filtered results',async()=>{
    const user=userEvent.setup();
    render(<App/>);
    const input=await screen.findByRole('searchbox',{name:'Recept vagy hozzávaló keresése'});
    await user.click(input);
    await user.type(input,'túró');
    expect(screen.getByRole('searchbox',{name:'Recept vagy hozzávaló keresése'})).toBe(input);
    expect(document.activeElement).toBe(input);
    expect((input as HTMLInputElement).value).toBe('túró');
    expect(screen.getByRole('heading',{name:'Receptek'})).toBeTruthy();
    expect(screen.getByRole('heading',{name:'Túrós tarte'})).toBeTruthy();
    await user.keyboard('{Backspace}');
    expect(document.activeElement).toBe(input);
    expect((input as HTMLInputElement).value).toBe('túr');
  });
});
