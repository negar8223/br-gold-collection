import type { ReactNode } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function SectionHeading({ eyebrow, title, description, action }: Props) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ alignItems: { xs: 'flex-start', sm: 'flex-end' }, justifyContent: 'space-between' }}
    >
      <Box sx={{ maxWidth: 640 }}>
        {eyebrow && (
          <Typography
            variant="overline"
            component="p"
            sx={{ color: 'text.secondary', letterSpacing: 2, mb: 0.5 }}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h4" component="h2" sx={{ fontWeight: 800, lineHeight: 1.3 }}>
          {title}
        </Typography>
        {description && (
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1 }}>
            {description}
          </Typography>
        )}
      </Box>
      {action}
    </Stack>
  );
}
