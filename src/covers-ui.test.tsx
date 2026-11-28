// @vitest-environment jsdom
import 'fake-indexeddb/auto';
import {afterEach,describe,expect,it,vi} from 'vitest';
import {cleanup,render,screen,within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

afterEach(()=>{cleanup();vi.restoreAllMocks()});

describe('published recipe cover',()=>{
  it('shows the image in catalogue and detail while retaining search focus',async()=>{
    vi.spyOn(window,'scrollTo').mockImplementation(()=>{});
    const user=userEvent.setup();
    const {container}=render(<App/>);
    const search=await screen.findByRole('searchbox',{name:'Recept vagy hozzávaló keresése'});
    await user.click(search);await user.type(search,'choux');
    const card=screen.getByRole('button',{name:'Choux craquelin megnyitása'});
    const photo=within(card).getByRole('presentation') as HTMLImageElement;
    expect(photo.getAttribute('src')).toContain('recipe-covers/food-24ad4a3c.jpg');
    expect(document.activeElement).toBe(search);
    await user.click(card);
    const detail=container.querySelector('.detail-image img');
    expect(detail?.getAttribute('src')).toContain('recipe-covers/food-24ad4a3c.jpg');
  });
});
