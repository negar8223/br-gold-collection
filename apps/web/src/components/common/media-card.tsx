'use client';

import Link from 'next/link';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';

type Props = {
  image: string;
  title: string;
  subtitle?: string;
  href?: string;
};

export function MediaCard({ image, title, subtitle, href = '/' }: Props) {
  return (
    <Card sx={{ height: '100%', bgcolor: 'transparent', boxShadow: 'none' }}>
      <CardActionArea
        component={Link}
        href={href}
        sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
      >
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{ aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: 1 }}
        />
        <CardContent sx={{ px: 0.5, py: 1.5 }}>
          <Stack spacing={0.25}>
            <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 700 }}>
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {subtitle}
              </Typography>
            )}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
