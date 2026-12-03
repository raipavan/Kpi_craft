import { getConnectedSeoPlugins } from '@/lib/seo/metadata'

export async function ConnectedSeoHead() {
  const plugins = await getConnectedSeoPlugins()

  return (
    <>
      {/* Google Search Console Verification Meta Tag */}
      {plugins.googleVerificationToken && (
        <meta name="google-site-verification" content={plugins.googleVerificationToken} />
      )}

      {/* Google Analytics 4 Script */}
      {plugins.ga4MeasurementId && (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${plugins.ga4MeasurementId}`}
          />
          <script
            id="ga4-init"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${plugins.ga4MeasurementId}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      )}

      {/* Google Tag Manager Container */}
      {plugins.gtmContainerId && (
        <script
          id="gtm-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${plugins.gtmContainerId}');
            `,
          }}
        />
      )}
    </>
  )
}
