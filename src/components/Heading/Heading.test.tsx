import { screen } from '@testing-library/react';
import { Heading } from '.';
import { customRender } from '../../utils/custom-render';

describe('<Heading />', () => {
  it('should render a hending', () => {
    customRender(<Heading>Oi</Heading>);
    expect(screen.getByRole('heading', { name: /oi/i })).toHaveStyleRule('font-size', '5rem');
  });
});
