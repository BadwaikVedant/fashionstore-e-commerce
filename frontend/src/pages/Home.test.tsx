import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Home } from '../pages/Home';

// Mock the components that might cause issues in tests
jest.mock('../components/LogoShowcase', () => {
  return function LogoShowcase() {
    return <div>Logo Showcase</div>;
  };
});

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{component}</BrowserRouter>
    </QueryClientProvider>
  );
};

describe('Home Component', () => {
  it('renders the hero section', () => {
    renderWithProviders(<Home />);

    expect(screen.getByText('Discover Your Style')).toBeInTheDocument();
    expect(screen.getByText('Shop the latest trends in fashion. Quality products at unbeatable prices.')).toBeInTheDocument();
  });

  it('renders the call-to-action buttons', () => {
    renderWithProviders(<Home />);

    expect(screen.getByText('Shop Now')).toBeInTheDocument();
    expect(screen.getByText('View Sale')).toBeInTheDocument();
  });

  it('renders the features section', () => {
    renderWithProviders(<Home />);

    expect(screen.getByText('Free Shipping')).toBeInTheDocument();
    expect(screen.getByText('Secure Payment')).toBeInTheDocument();
    expect(screen.getByText('24/7 Support')).toBeInTheDocument();
    expect(screen.getByText('Quality Products')).toBeInTheDocument();
  });

  it('renders the categories section', () => {
    renderWithProviders(<Home />);

    expect(screen.getByText('Shop by Category')).toBeInTheDocument();
    expect(screen.getByText('Men')).toBeInTheDocument();
    expect(screen.getByText('Women')).toBeInTheDocument();
    expect(screen.getByText('Kids')).toBeInTheDocument();
    expect(screen.getByText('Accessories')).toBeInTheDocument();
  });
});
