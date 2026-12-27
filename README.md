# Chal Raha Hai? · Public evidence

[Dashboard](https://deep28777.github.io/chalrahahai/) · [Method](https://deep28777.github.io/chalrahahai/method.html) · [Daily files](days/)

This independent record starts on 26 December 2026 at 22:46 IST. The first day is partial.
A scheduled GitHub Actions job checks completed days at 01:17 IST and again at 16:26 IST. Scheduled jobs may be delayed.
Each folder uses the Indian calendar date. Each file is named by its hour in India.
The hourUTC field gives the same start time in UTC.

Each check contains five values in order.

1. Public page identifier
2. Minute within the hour
3. Number of distinct usable Indian networks
4. Derived status
5. Globalping measurement ID, or null when missing

For an ID, see https://api.globalping.io/v1/measurements/ followed by that ID while the result is available.
A missing row or unknown status does not establish availability. The archive contains derived observations,
not raw HTTP traffic, personal reports, or proof of successful login. The original checks are performed by Globalping.

Inside a day folder run `sha256sum -c SHA256SUMS`. The archive job verifies Cloudflare's checksums,
rejects unexpected fields, and refuses to replace changed files. Git history allows comparison with older
copies. This is not an immutable timestamping service. Keep independent copies for long-term verification.
