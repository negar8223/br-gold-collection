import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { MediaCard } from '@/components/common/media-card';
import { AppLinkButton } from '@/components/common/app-link';
import { SectionHeading } from '@/components/common/section-heading';

import { categories, galleryImages, processSteps, products } from '@/data/landing';

const outlineOnDark = {
  color: '#E5D4CA',
  borderColor: 'rgba(211,194,182,0.55)',
  '&:hover': { borderColor: '#E5D4CA' },
};

export default function Home() {
  return (
    <>
      <SiteHeader />

      <Box component="main">
        <Box
          sx={{
            position: 'relative',
            minHeight: { xs: 520, md: 640 },
            display: 'grid',
            alignItems: 'center',
            color: '#E5D4CA',
            backgroundImage:
              'linear-gradient(90deg, rgba(37,32,29,0.92) 0%, rgba(37,32,29,0.45) 70%), url(/images/hero.svg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <Container maxWidth="lg">
            <Stack spacing={2.5} sx={{ maxWidth: 560, py: 8 }}>
              <Typography
                variant="overline"
                sx={{ letterSpacing: 4, color: 'rgba(211,194,182,0.85)' }}
              >
                مجموعهٔ پاییز
              </Typography>
              <Typography variant="h2" component="h1" sx={{ fontWeight: 900, lineHeight: 1.25 }}>
                زیبایی، در سادگی
              </Typography>
              <Typography variant="body1" sx={{ color: 'rgba(229,212,202,0.82)', lineHeight: 2 }}>
                جواهرات دست‌ساز با طراحی مینیمال؛ هر قطعه با دقت ساخته و با ضمانت بازگشت ارسال
                می‌شود.
              </Typography>
              <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', gap: 1 }}>
                <AppLinkButton href="/collections" variant="contained" size="large">
                  مشاهدهٔ مجموعه
                </AppLinkButton>
                <AppLinkButton
                  href="/about"
                  variant="outlined"
                  size="large"
                  sx={outlineOnDark}
                >
                  داستان ما
                </AppLinkButton>
              </Stack>
            </Stack>
          </Container>
        </Box>

        <Box sx={{ py: { xs: 6, md: 10 } }}>
          <Container maxWidth="lg">
            <SectionHeading
              eyebrow="دسته‌بندی‌ها"
              title="خلق، ساخت و پوشیدن"
              description="از انگشترهای روزمره تا قطعات ویژهٔ مهمانی؛ هر دسته با طراحی و متریال یکسان ساخته می‌شود."
              action={
                <AppLinkButton href="/collections" sx={{ fontWeight: 700 }}>
                  همهٔ دسته‌بندی‌ها
                </AppLinkButton>
              }
            />
            <Box
              sx={{
                mt: 4,
                display: 'grid',
                gap: 3,
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              }}
            >
              {categories.map((category) => (
                <MediaCard
                  key={category.id}
                  image={category.image}
                  title={category.title}
                  subtitle={category.count}
                />
              ))}
            </Box>
          </Container>
        </Box>

        <Box sx={{ bgcolor: '#25201D', color: '#E5D4CA', py: { xs: 6, md: 10 } }}>
          <Container maxWidth="lg">
            <Box
              sx={{
                display: 'grid',
                gap: { xs: 4, md: 6 },
                gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
                alignItems: 'center',
              }}
            >
              <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {galleryImages.map((src) => (
                  <Box
                    key={src}
                    component="img"
                    src={src}
                    alt=""
                    sx={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: 1 }}
                  />
                ))}
              </Box>
              <Stack spacing={2}>
                <Typography
                  variant="overline"
                  sx={{ letterSpacing: 4, color: 'rgba(211,194,182,0.7)' }}
                >
                  دربارهٔ Br gold collection
                </Typography>
                <Typography variant="h4" component="h2" sx={{ fontWeight: 800, lineHeight: 1.45 }}>
                  احساس، فراتر از تکنیک
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: 'rgba(211,194,182,0.82)', lineHeight: 2 }}
                >
                  هر قطعهٔ Br gold collection حاصل ساعت‌ها طراحی و ساخت دستی است؛ از انتخاب فلز و سنگ تا
                  پرداخت نهایی. باور ما این است که یک جواهر باید سال‌ها همراه شما بماند.
                </Typography>
                <AppLinkButton
                  href="/about"
                  variant="outlined"
                  sx={{ alignSelf: 'flex-start', ...outlineOnDark }}
                >
                  بیشتر بخوانید
                </AppLinkButton>
              </Stack>
            </Box>
          </Container>
        </Box>

        <Box sx={{ py: { xs: 6, md: 10 } }}>
          <Container maxWidth="lg">
            <SectionHeading
              eyebrow="پرفروش‌ها"
              title="انتخاب مشتریان"
              description="قطعاتی که بیشترین رضایت را داشته‌اند و همیشه در دسترس‌اند."
              action={
                <AppLinkButton href="/collections" sx={{ fontWeight: 700 }}>
                  مشاهدهٔ همه
                </AppLinkButton>
              }
            />
            <Box
              sx={{
                mt: 4,
                display: 'grid',
                gap: 2.5,
                gridTemplateColumns: {
                  xs: 'repeat(2, 1fr)',
                  sm: 'repeat(3, 1fr)',
                  md: 'repeat(5, 1fr)',
                },
              }}
            >
              {products.map((product) => (
                <MediaCard
                  key={product.id}
                  image={product.image}
                  title={product.title}
                  subtitle={product.price}
                />
              ))}
            </Box>
          </Container>
        </Box>

        <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.paper' }}>
          <Container maxWidth="lg">
            <Box
              sx={{
                display: 'grid',
                gap: { xs: 4, md: 6 },
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                alignItems: 'center',
              }}
            >
              <Box
                component="img"
                src="/images/br-logo.jpg"
                alt="لوگوی Br gold collection"
                sx={{ width: '100%', borderRadius: 2, aspectRatio: '1 / 1', objectFit: 'cover' }}
              />
              <Stack spacing={2}>
                <Typography variant="overline" sx={{ letterSpacing: 4, color: 'text.secondary' }}>
                  فرایند ساخت
                </Typography>
                <Typography variant="h4" component="h2" sx={{ fontWeight: 800, lineHeight: 1.45 }}>
                  به فرایندمان باور داریم
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 2 }}>
                  از طراحی اولیه تا بسته‌بندی، همهٔ مراحل در کارگاه ما انجام می‌شود و قابل
                  پیگیری است.
                </Typography>
                <Stack component="ul" spacing={1} sx={{ m: 0, pr: 2.5, pl: 0 }}>
                  {processSteps.map((step) => (
                    <Typography key={step} component="li" variant="body2" sx={{ lineHeight: 2 }}>
                      {step}
                    </Typography>
                  ))}
                </Stack>
                <AppLinkButton
                  href="/craft"
                  variant="contained"
                  sx={{ alignSelf: 'flex-start' }}
                >
                  مشاهدهٔ کارگاه
                </AppLinkButton>
              </Stack>
            </Box>
          </Container>
        </Box>
      </Box>

      <SiteFooter />
    </>
  );
}

