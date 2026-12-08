import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { AppLink } from '@/components/common/app-link';

import { footerColumns } from '@/data/landing';

const linkSx = {
  color: 'rgba(211,194,182,0.75)',
  textDecoration: 'none',
  fontSize: 14,
  '&:hover': { color: '#E5D4CA' },
};

export function SiteFooter() {
  return (
    <Box component="footer" sx={{ bgcolor: '#25201D', color: '#E5D4CA', py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gap: 4,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: '2fr repeat(3, 1fr)' },
          }}
        >
          <Stack spacing={2} sx={{ maxWidth: 360 }}>
            <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: 1.5 }}>
              Br gold collection
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(211,194,182,0.8)', lineHeight: 2 }}>
              جواهرات دست‌ساز با طراحی مینیمال؛ ساخته‌شده در کارگاه داخلی و ارسال با ضمانت
              بازگشت.
            </Typography>
          </Stack>

          {footerColumns.map((column) => (
            <Stack key={column.title} spacing={1.5}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {column.title}
              </Typography>
              {column.links.map((link) => (
                <AppLink key={link.href} href={link.href} sx={linkSx}>
                  {link.label}
                </AppLink>
              ))}
            </Stack>
          ))}
        </Box>

        <Divider sx={{ my: 4, borderColor: 'rgba(211,194,182,0.22)' }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{ justifyContent: 'space-between', color: 'rgba(211,194,182,0.65)' }}
        >
          <Typography variant="caption">© Br gold collection — تمام حقوق محفوظ است.</Typography>
          <Typography variant="caption">ساخته‌شده با Next.js و MUI</Typography>
        </Stack>
      </Container>
    </Box>
  );
}
