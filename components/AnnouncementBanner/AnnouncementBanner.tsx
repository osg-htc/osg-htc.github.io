'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CelebrationIcon from '@mui/icons-material/Celebration';
import { Box, Container } from '@mui/material';

import {
  ANNOUNCEMENT_EXPIRES,
  ANNOUNCEMENT_HREF,
  ANNOUNCEMENT_TEXT,
} from './config';
import { Confetti } from './Confetti';

/**
 * Homepage banner linking to the article set in config.ts.
 *
 * The layout only renders this while the build date is before the expiry; the
 * effect below covers the window between a build and the expiry passing, so a
 * cached page stops showing it too. Styling lives in globals.css.
 */
export function AnnouncementBanner() {
  const pathname = usePathname();
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (new Date() >= new Date(ANNOUNCEMENT_EXPIRES)) setExpired(true);
  }, []);

  if (expired || pathname !== '/') return null;

  return (
    <Link className='announcement-banner' href={ANNOUNCEMENT_HREF}>
      <Confetti />
      <Container maxWidth='xl' sx={{ position: 'relative', py: 1, textAlign: 'center' }}>
        <CelebrationIcon fontSize='inherit' sx={{ verticalAlign: 'text-bottom', mr: 0.5 }} />
        <span>{ANNOUNCEMENT_TEXT}</span>
        <Box component='span' className='announcement-banner-cta' sx={{ ml: 2, whiteSpace: 'nowrap' }}>
          Read More{' '}
          <ArrowForwardIcon fontSize='inherit' sx={{ verticalAlign: 'text-bottom' }} />
        </Box>
      </Container>
    </Link>
  );
}
