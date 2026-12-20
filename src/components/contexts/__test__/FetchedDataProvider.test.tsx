import React from 'react';
import { render, screen } from '@testing-library/react';
import { FetchedDataContext, FetchedDataProvider } from '../FetchedDataContext';
import { useFetch } from '../../hooks/useFetch';
import { useLocation } from '../../hooks/useLocation';
import { useToday } from '../../hooks/useToday';
import { DateInfo, FetchedData, Meta, Timings } from '../../../types';

jest.mock('../../hooks/useFetch');
jest.mock('../../hooks/useLocation');
jest.mock('../../hooks/useToday');


describe('FetchedDataProvider', () => {
  const mockUseFetch = useFetch as jest.Mock;
  const mockUseLocation = useLocation as jest.Mock;
  const mockUseToday = useToday as jest.Mock;

  beforeEach(() => {
    mockUseLocation.mockReturnValue({ latitude: 10, longitude: 20 });
    mockUseToday.mockReturnValue('23-07-2024');
  });

  it('provides loaded and data from useFetch', () => {
    const mockData: FetchedData = {
      timings: {} as Timings,
      date: {} as DateInfo,
      meta: {} as Meta
    };
    mockUseFetch.mockReturnValue({ loaded: true, data: mockData, error: null });

    let contextValue: any;
    const TestComponent = () => {
      contextValue = React.useContext(FetchedDataContext);
      return null;
    };

    render(
      <FetchedDataProvider>
        <TestComponent />
      </FetchedDataProvider>
    );

    expect(contextValue).toEqual({ loaded: true, data: mockData, error: null });
    expect(mockUseFetch).toHaveBeenCalledWith(
      'https://api.aladhan.com/v1/timings/23-07-2024?latitude=10&longitude=20'
    );
  });

  it('provides loaded as false when useFetch is loading', () => {
    mockUseFetch.mockReturnValue({ loaded: false, data: null, error: null });

    let contextValue: any;
    const TestComponent = () => {
      contextValue = React.useContext(FetchedDataContext);
      return null;
    };

    render(
      <FetchedDataProvider>
        <TestComponent />
      </FetchedDataProvider>
    );

    expect(contextValue).toEqual({ loaded: false, data: null, error: null });
  });

  it('waits for the location before fetching', () => {
    mockUseLocation.mockReturnValue(null);
    mockUseFetch.mockReturnValue({ loaded: false, data: null, error: null });

    render(
      <FetchedDataProvider>
        <div />
      </FetchedDataProvider>
    );

    expect(mockUseFetch).toHaveBeenCalledWith(null);
  });

  it('renders children correctly', () => {
    mockUseFetch.mockReturnValue({ loaded: true, data: null, error: null });

    render(
      <FetchedDataProvider>
        <div data-testid="child">Child Component</div>
      </FetchedDataProvider>
    );

    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });
});
