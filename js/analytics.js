/* Stage 232: Google Analytics 4. Pre-launch audit: send route name
   only (never hash ids such as profile uid) to Google. */
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
gtag('js',new Date());
gtag('config','G-W7GVRMRC4H',{send_page_view:false,anonymize_ip:true});
function mfAnalyticsPageView(){
  var route=(location.hash.replace(/^#\//,'').split('/')[0]||'home').replace(/[^a-z-]/g,'')||'home';
  gtag('event','page_view',{
    page_location:location.origin+location.pathname+'#/'+route,
    page_title:document.title,
    page_path:location.pathname+'#/'+route
  });
}
mfAnalyticsPageView();
addEventListener('hashchange',mfAnalyticsPageView);
