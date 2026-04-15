Hi Alice,

Thanks for reaching out.

I investigated the issue with `site.recruitment.shq.nz` and found that the problem is caused by an incorrect DNS configuration. The domain is currently pointing to the IP address `192.168.1.10`, which is a private/internal IP and not accessible from the public internet. This is why the site cannot be reached in your browser.

Based on the information you provided, the correct server IP should be `120.138.30.179`. Updating the DNS A record for `site.recruitment.shq.nz` to point to this public IP should resolve the issue. Once updated, it may take some time for DNS changes to propagate.

To verify, I temporarily bypassed DNS locally and was able to access the site. From the page source, I retrieved the following code:

<!-- This is what you're looking for: R2JhNy9WaU1SNzBJdXcxQkdDUkhKVFNHZTlrSlpCU2xQOVFtMTA4QlZ0NVE= -->

Please update the DNS record and let me know if you’d like help confirming once the change has taken effect.

Cheers,
Elijah
