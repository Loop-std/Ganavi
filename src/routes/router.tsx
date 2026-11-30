import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/layouts/RootLayout.tsx'
import { ArtisansPage } from '@/pages/ArtisansPage.tsx'
import { BridalPage } from '@/pages/BridalPage.tsx'
import { CollectionDetailPage } from '@/pages/CollectionDetailPage.tsx'
import { CollectionsPage } from '@/pages/CollectionsPage.tsx'
import { ContactPage } from '@/pages/ContactPage.tsx'
import { CustomEnquiryPage } from '@/pages/CustomEnquiryPage.tsx'
import { DesignArchivePage } from '@/pages/DesignArchivePage.tsx'
import { DesignDetailPage } from '@/pages/DesignDetailPage.tsx'
import { GanaviExpressPage } from '@/pages/GanaviExpressPage.tsx'
import { HomePage } from '@/pages/HomePage.tsx'
import { NotFoundPage } from '@/pages/NotFoundPage.tsx'
import { OurStoryPage } from '@/pages/OurStoryPage.tsx'
import { paths } from './paths.ts'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.ourStory, element: <OurStoryPage /> },
      { path: paths.collections, element: <CollectionsPage /> },
      { path: '/collections/:slug', element: <CollectionDetailPage /> },
      { path: paths.designArchive, element: <DesignArchivePage /> },
      { path: '/design-archive/:id', element: <DesignDetailPage /> },
      { path: paths.bridal, element: <BridalPage /> },
      { path: paths.express, element: <GanaviExpressPage /> },
      { path: paths.artisans, element: <ArtisansPage /> },
      { path: paths.enquiry, element: <CustomEnquiryPage /> },
      { path: paths.contact, element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
