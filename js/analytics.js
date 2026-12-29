/* Stage 232: Google Analytics 4. Pre-launch audit: send route name
   only (never hash ids such as profile uid) to Google.
   Security audit (build 247): the manual page_view was sanitized,
   but GA's automatic events (session_start, first_visit,
   user_engagement, enhanced-measurement) read the page location
   from gtag config/state — with no sanitized page_location in
   config they could carry the full URL incl. #/u/<uid> or
   #/messages/<id>. So config AND every hashchange now pin
   page_location/page_path/page_title to the sanitized route
   before any event fires. document.title is not sent either:
   the router builds it from raw hash segments (lesson/level id). */
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
function mfAnalyticsRoute(){
  return (location.hash.replace(/^#\//,'').split('/')[0]||'home').replace(/[^a-z-]/g,'')||'home';
}
function mfAnalyticsPage(){
  var route=mfAnalyticsRoute();
  return {
    page_location:location.origin+location.pathname+'#/'+route,
    page_path:location.pathname+'#/'+route,
    page_title:'MF — '+route
  };
}
gtag('js',new Date());
var mfAnalyticsInit=mfAnalyticsPage();
mfAnalyticsInit.send_page_view=false;
mfAnalyticsInit.anonymize_ip=true;
mfAnalyticsInit.allow_google_signals=false;
mfAnalyticsInit.allow_ad_personalization_signals=false;
mfAnalyticsInit.cookie_flags='SameSite=Lax;Secure';
gtag('config','G-W7GVRMRC4H',mfAnalyticsInit);
function mfAnalyticsPageView(){
  var page=mfAnalyticsPage();
  gtag('set',page);
  gtag('event','page_view',page);
}
mfAnalyticsPageView();
addEventListener('hashchange',mfAnalyticsPageView);
