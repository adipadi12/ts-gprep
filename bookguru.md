"The first reports came from testing on mobile devices where the website felt noticeably slower than desktop. I profiled the application using the browser developer tools and compared network loading, rendering and asset sizes between desktop and mobile. That showed our images were significantly larger than necessary for mobile."

"We measured it by comparing page load times before and after the optimizations under similar test conditions."

"First I'd check the browser's Network tab to identify slow or oversized requests. Second I'd look at asset sizes—images, fonts and JavaScript bundles—to see what can be compressed or lazy-loaded. Third I'd profile rendering and JavaScript execution to determine whether the bottleneck is network, rendering or CPU."