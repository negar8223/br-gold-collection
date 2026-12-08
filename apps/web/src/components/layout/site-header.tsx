'use client';

import { useState } from 'react';
import Link from 'next/link';

import AppBar from '@mui/material/AppBar';
import Drawer from '@mui/material/Drawer';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

import { BrandLogo } from '@/components/brand/brand-logo';
import { navLinks } from '@/data/landing';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        bgcolor: 'rgba(241,241,241,0.94)',
        backdropFilter: 'blur(8px)',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4 } }}>
        <Toolbar
          disableGutters
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: 2,
            minHeight: 68,
          }}
        >
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: 'inherit',
              textDecoration: 'none',
              justifySelf: 'start',
            }}
          >
            <BrandLogo />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 900,
                letterSpacing: 1.5,
                whiteSpace: 'nowrap',
                fontSize: { xs: 15, sm: 20 },
              }}
            >
              Br gold collection
            </Typography>
          </Link>

          <Stack
            direction="row"
            spacing={1}
            sx={{ justifyContent: 'center', display: { xs: 'none', md: 'flex' } }}
          >
            {navLinks.map((link) => (
              <Button
                key={link.href}
                component={Link}
                href={link.href}
                color="inherit"
                sx={{ fontWeight: 600 }}
              >
                {link.label}
              </Button>
            ))}
          </Stack>

          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', justifySelf: 'end' }}>
            <IconButton aria-label="جست‌وجو" size="small">
              <SearchIcon fontSize="small" />
            </IconButton>
            <IconButton aria-label="حساب کاربری" size="small">
              <PersonOutlinedIcon fontSize="small" />
            </IconButton>
            <IconButton aria-label="سبد خرید" size="small">
              <ShoppingBagOutlinedIcon fontSize="small" />
            </IconButton>
            <IconButton
              aria-label="باز کردن منو"
              size="small"
              onClick={() => setOpen(true)}
              sx={{ display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: 280, p: 2, bgcolor: '#F1F1F1' } } }}
      >
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            منو
          </Typography>
          <IconButton aria-label="بستن منو" size="small" onClick={() => setOpen(false)}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>
        <Divider sx={{ mb: 1 }} />
        <Stack spacing={0.5}>
          {navLinks.map((link) => (
            <Button
              key={link.href}
              component={Link}
              href={link.href}
              color="inherit"
              onClick={() => setOpen(false)}
              sx={{ justifyContent: 'flex-start', fontWeight: 600 }}
            >
              {link.label}
            </Button>
          ))}
        </Stack>
      </Drawer>
    </AppBar>
  );
}
