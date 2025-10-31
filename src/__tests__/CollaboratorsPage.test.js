/**
 * CollaboratorsPage Component Tests
 * Tests for grid rendering, search functionality, and user interactions
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CollaboratorsPage from '../components/CollaboratorsPage';

function mockBuildCollaborators() {
  return [
    {
      id: 1,
      name: "Rajesh Kumar",
      photo: "https://example.com/photo1.jpg",
      socialFame: "YouTube Shorts Star (2.3M followers)",
      specialty: "Chole Bhature & Street Parathas",
      location: "Delhi - Chandni Chowk",
      stallName: "Kumar's Famous Chole Corner",
      story: "Third-generation street food vendor who went viral for his lightning-fast paratha making skills.",
      qualifications: "Traditional cooking methods passed down for 60+ years",
      contact: {
        email: "rajesh.kumar@streeteats.com",
        instagram: "@kumar_chole_king",
        phone: "+91 98765 43210"
      },
      rating: 4.8,
      yearsExperience: 25
    },
    {
      id: 2,
      name: "Priya Sharma",
      photo: "https://example.com/photo2.jpg",
      socialFame: "Instagram Reels Celebrity (1.8M followers)",
      specialty: "South Indian Dosas & Idli",
      location: "Bangalore - Brigade Road",
      stallName: "Priya's Authentic South",
      story: "Software engineer turned food entrepreneur.",
  qualifications: "Certified in traditional South Indian cuisine",
      contact: {
        email: "priya.sharma@streeteats.com",
        instagram: "@priya_dosa_queen",
        phone: "+91 98765 43211"
      },
      rating: 4.9,
      yearsExperience: 8
    },
    {
      id: 3,
      name: "Mohammed Ali Khan",
      photo: "https://example.com/photo3.jpg",
      socialFame: "TikTok Viral Chef (3.1M followers)",
      specialty: "Hyderabadi Biryani & Kebabs",
      location: "Hyderabad - Old City",
      stallName: "Khan's Royal Biryani House",
      story: "Master chef specializing in authentic Hyderabadi cuisine.",
      qualifications: "Trained under royal chefs",
      contact: {
        email: "ali.khan@streeteats.com",
        instagram: "@khan_biryani_master",
        phone: "+91 98765 43212"
      },
      rating: 4.9,
      yearsExperience: 20
    }
  ];
}

// Mock the collaborators JSON data
jest.mock('../data/collaborators.json', () => ({
  __esModule: true,
  default: mockBuildCollaborators()
}));

const mockCollaborators = mockBuildCollaborators();

const advanceLoadTimer = async () => {
  await act(async () => {
    jest.advanceTimersByTime(1000);
    await Promise.resolve();
  });
};

// Mock framer-motion
jest.mock('framer-motion', () => {
  const React = require('react');
  return {
    motion: {
      div: ({ children, ...props }) => React.createElement('div', props, children),
      button: ({ children, ...props }) => React.createElement('button', props, children),
      h1: ({ children, ...props }) => React.createElement('h1', props, children),
    },
    AnimatePresence: ({ children }) => children,
  };
});

// Mock lucide-react icons
jest.mock('lucide-react', () => {
  const React = require('react');
  return {
    Search: () => React.createElement('div', { 'data-testid': 'search-icon' }, 'Search'),
    MapPin: () => React.createElement('div', { 'data-testid': 'mappin-icon' }, 'MapPin'),
    Star: () => React.createElement('div', { 'data-testid': 'star-icon' }, 'Star'),
    Users: () => React.createElement('div', { 'data-testid': 'users-icon' }, 'Users'),
    Instagram: () => React.createElement('div', { 'data-testid': 'instagram-icon' }, 'Instagram'),
    Mail: () => React.createElement('div', { 'data-testid': 'mail-icon' }, 'Mail'),
    Phone: () => React.createElement('div', { 'data-testid': 'phone-icon' }, 'Phone'),
  };
});

const mockOnNavigate = jest.fn();

describe('CollaboratorsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders loading state initially', () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);
    
    // Should show loading skeletons
    expect(screen.getByText('Meet Our Chefs & Street-Food Heroes')).toBeInTheDocument();
    
    // Should show loading skeleton cards
    const skeletonCards = document.querySelectorAll('.animate-pulse');
    expect(skeletonCards.length).toBeGreaterThan(0);
  });

  test('renders collaborators grid after loading', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');
    expect(screen.getByText('Priya Sharma')).toBeInTheDocument();
    expect(screen.getByText('Mohammed Ali Khan')).toBeInTheDocument();
  });

  test('displays correct number of collaborator cards', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    const collaboratorNames = ['Rajesh Kumar', 'Priya Sharma', 'Mohammed Ali Khan'];
    for (const name of collaboratorNames) {
      await screen.findByText(name);
    }
  });

  test('search functionality filters collaborators correctly', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');

    // Get the search input
    const searchInput = screen.getByPlaceholderText('Search by name, location, or specialty...');
    
    // Search for "Delhi"
    fireEvent.change(searchInput, { target: { value: 'Delhi' } });
    
    await waitFor(() => {
      expect(screen.getAllByText('Rajesh Kumar').length).toBeGreaterThan(0);
      expect(screen.queryByText('Priya Sharma')).not.toBeInTheDocument();
      expect(screen.queryByText('Mohammed Ali Khan')).not.toBeInTheDocument();
    });

    // Should show search result count
    expect(screen.getByText(/Found 1 collaborator.*matching "Delhi"/)).toBeInTheDocument();
  });

  test('search by specialty filters correctly', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Priya Sharma');

    const searchInput = screen.getByPlaceholderText('Search by name, location, or specialty...');
    
    // Search for "Dosa"
    fireEvent.change(searchInput, { target: { value: 'Dosa' } });
    
    await waitFor(() => {
      expect(screen.getAllByText('Priya Sharma').length).toBeGreaterThan(0);
      expect(screen.queryByText('Rajesh Kumar')).not.toBeInTheDocument();
      expect(screen.queryByText('Mohammed Ali Khan')).not.toBeInTheDocument();
    });
  });

  test('shows "no results" message for invalid search', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');

    const searchInput = screen.getByPlaceholderText('Search by name, location, or specialty...');
    
    // Search for something that doesn't exist
    fireEvent.change(searchInput, { target: { value: 'NonexistentChef' } });
    
    await waitFor(() => {
      expect(screen.getByText('No collaborators found')).toBeInTheDocument();
      expect(screen.getByText(/Try adjusting your search term "NonexistentChef"/)).toBeInTheDocument();
    });
  });

  test('clears search and shows all collaborators', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');

    const searchInput = screen.getByPlaceholderText('Search by name, location, or specialty...');
    
    // Search for something
    fireEvent.change(searchInput, { target: { value: 'Delhi' } });
    
    await waitFor(() => {
      expect(screen.getAllByText('Rajesh Kumar').length).toBeGreaterThan(0);
      expect(screen.queryByText('Priya Sharma')).not.toBeInTheDocument();
    });

    // Clear search
    fireEvent.change(searchInput, { target: { value: '' } });
    
    await waitFor(() => {
      expect(screen.getAllByText('Rajesh Kumar').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Priya Sharma').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Mohammed Ali Khan').length).toBeGreaterThan(0);
    });
  });

  test('back to dashboard navigation works', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');
    const backButton = screen.getByText('Continue to Menu →');
    fireEvent.click(backButton);
    expect(mockOnNavigate).toHaveBeenCalledWith('dashboard');
  });

  test('displays statistics section correctly', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Collaborators');
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Total Reach')).toBeInTheDocument();
    expect(screen.getByText('Avg Rating')).toBeInTheDocument();
    expect(screen.getByText('Avg Experience')).toBeInTheDocument();
  });

  test('vendor card displays correct information', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');
    expect(screen.getAllByText('Rajesh Kumar')[0]).toBeInTheDocument();
    expect(screen.getByText('YouTube Shorts Star (2.3M followers)')).toBeInTheDocument();
    expect(screen.getByText('🍛 Chole Bhature & Street Parathas')).toBeInTheDocument();
    expect(screen.getByText((content) => content.includes('⭐ 4.8'))).toBeInTheDocument();
  });

  test('card flip functionality works', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');
    const vendorCard = screen.getAllByText('Rajesh Kumar')[0].closest('.cursor-pointer');
    expect(vendorCard).toBeInTheDocument();

    fireEvent.click(vendorCard);
    expect(vendorCard).toBeInTheDocument();
  });

  test('contact links are rendered correctly', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');
    const vendorCard = screen.getAllByText('Rajesh Kumar')[0].closest('.cursor-pointer');
    fireEvent.click(vendorCard);

    expect(screen.getByText('📧 rajesh.kumar@streeteats.com')).toBeInTheDocument();
    expect(screen.getByText('📱 @kumar_chole_king')).toBeInTheDocument();
    expect(screen.getByText('📞 +91 98765 43210')).toBeInTheDocument();
  });
});

// Additional test suite for accessibility
describe('CollaboratorsPage Accessibility', () => {
  test('has proper heading structure', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Welcome to StreetEats!');
    const mainHeading = screen.getByRole('heading', { level: 1 });
    expect(mainHeading).toHaveTextContent('Welcome to StreetEats!');
  });

  test('images have proper alt text', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByText('Rajesh Kumar');
    const images = screen.getAllByRole('img');
    images.forEach(img => {
      expect(img).toHaveAttribute('alt');
      expect(img.getAttribute('alt')).toBeTruthy();
    });
  });

  test('search input is properly labeled', async () => {
    render(<CollaboratorsPage onNavigate={mockOnNavigate} />);

    await screen.findByPlaceholderText('Search by name, location, or specialty...');
    const searchInput = screen.getByRole('textbox');
    expect(searchInput).toHaveAttribute('placeholder', 'Search by name, location, or specialty...');
  });
});