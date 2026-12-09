/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ActivitiesPage } from './components/ActivitiesPage';
import { ActivityModal } from './components/ActivityModal';
import { AdminPortalPage } from './components/AdminPortalPage';
import { ChaptersPage } from './components/ChaptersPage';
import { ContactPage } from './components/ContactPage';
import { EventModal } from './components/EventModal';
import { EventsPage } from './components/EventsPage';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { HomePage } from './components/HomePage';
import { LegalModal } from './components/LegalModal';
import { MemberAuthModal } from './components/MemberAuthModal';
import { MembershipPage } from './components/MembershipPage';
import { Navbar } from './components/Navbar';
import { PageBanner } from './components/PageBanner';
import { ProgramsPage } from './components/ProgramsPage';
import { TeamPage } from './components/TeamPage';
import { ActivityItem, COMMUNITY_INFO, CommunityEvent } from './content/communityData';

const VALID_ROUTES = new Set([
  '/',
  '/about',
  '/activities',
  '/events',
  '/programs',
  '/chapters',
  '/team',
  '/gallery',
  '/membership',
  '/contact',
  '/admin',
]);

const PAGE_TITLES: Record<string, string> = {
  '/': `${COMMUNITY_INFO.name} — ${COMMUNITY_INFO.tagline}`,
  '/about': `About Our Community — ${COMMUNITY_INFO.name}`,
  '/activities': `Our Activities — ${COMMUNITY_INFO.name}`,
  '/events': `Events & Workshops — ${COMMUNITY_INFO.name}`,
  '/programs': `Programs & Opportunities — ${COMMUNITY_INFO.name}`,
  '/chapters': `College Chapters — ${COMMUNITY_INFO.name}`,
  '/team': `Our Community Team — ${COMMUNITY_INFO.name}`,
  '/gallery': `Community Gallery — ${COMMUNITY_INFO.name}`,
  '/membership': `Join Us — ${COMMUNITY_INFO.name}`,
  '/contact': `Contact Us — ${COMMUNITY_INFO.name}`,
  '/admin': `Organizer Portal — ${COMMUNITY_INFO.name}`,
};

function normalizePath(pathname: string): string {
  const cleaned = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return VALID_ROUTES.has(cleaned) ? cleaned : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CommunityEvent | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [preselectedEnquiryType, setPreselectedEnquiryType] =
    useState<string>('Student Enquiry');
  const [preselectedSubject, setPreselectedSubject] = useState<string>('');

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath] || PAGE_TITLES['/'];
  }, [currentPath]);

  const navigate = (path: string) => {
    const next = normalizePath(path);
    if (next !== window.location.pathname) {
      window.history.pushState({}, '', next);
    }
    setCurrentPath(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyProgram = (programTitle: string) => {
    setPreselectedEnquiryType('Program Application');
    setPreselectedSubject(programTitle);
    navigate('/contact');
  };

  const handleStartChapter = () => {
    setPreselectedEnquiryType('Start a Chapter');
    setPreselectedSubject('Starting a College Chapter');
    navigate('/contact');
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return (
          <>
            <PageBanner
              eyebrow="About Our Community"
              title="More Than a Community. A Platform for Student Growth."
              description="Learn why Nexora was founded by Aafreen Taj, our vision and mission, and how inter-college collaboration empowers students."
              breadcrumb="About"
              onNavigate={navigate}
            />
            <AboutPage onNavigate={navigate} />
          </>
        );

      case '/activities':
        return (
          <>
            <PageBanner
              eyebrow="Our Activities"
              title="Hands-On Learning, Collaboration & Leadership."
              description="Explore 10 core student community formats—from technical and communication workshops to hackathons, coding competitions, and innovation challenges."
              breadcrumb="Activities"
              onNavigate={navigate}
            />
            <ActivitiesPage onSelectActivity={setSelectedActivity} />
          </>
        );

      case '/events':
        return (
          <>
            <PageBanner
              eyebrow="Events & Sessions"
              title="Workshops, Hackathons, Webinars & Meetups."
              description="Browse upcoming and past sample event formats across technical workshops, coding contests, webinars, and student networking circles."
              breadcrumb="Events"
              onNavigate={navigate}
            />
            <EventsPage onSelectEvent={setSelectedEvent} />
          </>
        );

      case '/programs':
        return (
          <>
            <PageBanner
              eyebrow="Programs & Opportunities"
              title="Grow Through Contribution, Mentorship & Skill Tracks."
              description="Explore Campus Ambassador roles, Student Volunteering, Community Leadership, Internship Information sharing, and peer-led Skill Development."
              breadcrumb="Programs"
              onNavigate={navigate}
            />
            <ProgramsPage onApplyProgram={handleApplyProgram} />
          </>
        );

      case '/chapters':
        return (
          <>
            <PageBanner
              eyebrow="College Chapters"
              title="Bringing Nexora Directly to Student Campuses."
              description="Connect your campus with an inter-college student ecosystem through Chapter Coordinators, peer activities, and collaborative events."
              breadcrumb="Chapters"
              onNavigate={navigate}
            />
            <ChaptersPage onStartChapter={handleStartChapter} />
          </>
        );

      case '/team':
        return (
          <>
            <PageBanner
              eyebrow="Our Community Team"
              title="Student Organizers, Coordinators & Volunteers."
              description="Meet Founder & Organizer Aafreen Taj along with editable role slots for our growing Core Team, Student Coordinators, Campus Ambassadors, and Volunteers."
              breadcrumb="Team"
              onNavigate={navigate}
            />
            <TeamPage onNavigate={navigate} />
          </>
        );

      case '/gallery':
        return (
          <>
            <PageBanner
              eyebrow="Community Gallery"
              title="Snapshots of Student Collaboration & Events."
              description="Browse placeholder community frames across workshops, hackathons, student meetups, and team coordination activities."
              breadcrumb="Gallery"
              onNavigate={navigate}
            />
            <GalleryPage />
          </>
        );

      case '/membership':
        return (
          <>
            <PageBanner
              eyebrow="Join Us"
              title="Your Journey Starts With One Connection."
              description="Become a Nexora student member to join workshops, collaborate on projects, build leadership confidence, and connect across campuses."
              breadcrumb="Join Us"
              onNavigate={navigate}
            />
            <MembershipPage />
          </>
        );

      case '/contact':
        return (
          <>
            <PageBanner
              eyebrow="Contact Us"
              title="Let's Build a Stronger Student Community Together."
              description="Reach out with student enquiries, college collaboration ideas, partnerships, program interest, or requests to start a campus chapter."
              breadcrumb="Contact"
              onNavigate={navigate}
            />
            <ContactPage
              preselectedEnquiryType={preselectedEnquiryType}
              preselectedSubject={preselectedSubject}
            />
          </>
        );

      case '/admin':
        return (
          <>
            <PageBanner
              eyebrow="Organizer Portal"
              title="Community Submissions"
              description="View and manage student memberships, event registrations, and community enquiries."
              breadcrumb="Organizer Portal"
              onNavigate={navigate}
            />
            <AdminPortalPage onNavigate={navigate} />
          </>
        );

      default:
        return (
          <HomePage
            onNavigate={navigate}
            onSelectActivity={setSelectedActivity}
            onSelectEvent={setSelectedEvent}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#15172A]">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenAuth={() => setAuthOpen(true)}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer
        onNavigate={navigate}
        onOpenLegal={setLegalDoc}
      />

      <ActivityModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onJoinCommunity={() => {
          setSelectedActivity(null);
          navigate('/membership');
        }}
      />

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <LegalModal documentType={legalDoc} onClose={() => setLegalDoc(null)} />

      <MemberAuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
