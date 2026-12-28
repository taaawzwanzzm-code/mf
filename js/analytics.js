/* Stage 232: Google Analytics 4 (measurement ID supplied by mo).
   External file because the enforced CSP blocks inline scripts. */
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
gtag('js',new Date());
gtag('config','G-W7GVRMRC4H',{send_page_view:false,anonymize_ip:true});
function mfAnalyticsPageView(){
  gtag('event','page_view',{
    page_location:location.href,
    page_title:document.title,
    page_path:location.pathname+location.search+location.hash
  });
}
mfAnalyticsPageView();
addEventListener('hashchange',mfAnalyticsPageView);
