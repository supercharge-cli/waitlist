export const filmUrl = 'https://anisurge-reels.s3.us-east-005.backblazeb2.com/Ryzo-Fast.mp4'
export const subject = 'You’re on the Ryzo Bot waitlist'
const intro = 'Thanks for joining the Ryzo Bot waitlist. We’ll send your invitation to this address when your early access is ready.'
const preview = 'See how Chief brings your bots together to research a launch, review code and brief you each morning.'
const note = 'If you didn’t sign up, you can ignore this email.'
export const text = [subject, intro, preview, 'Watch the 28-second film — '+filmUrl, 'The Ryzo Bot team at Supercharge AI', note].join('\n\n')

export const confirmation = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${subject}</title></head>
<body style="margin:0;background:#f2eee7;font-family:Arial,Helvetica,sans-serif">
<div style="display:none;max-height:0;overflow:hidden">Your spot is saved. No further steps needed. Meet your AI crew in 28 seconds.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2eee7"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffcf6;border-radius:24px;border:1px solid #e7dfd3">
<tr><td style="padding:24px 6%;border-bottom:1px solid #e7dfd3">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>
<td style="color:#211e19;font:bold 20px Arial,sans-serif;letter-spacing:-.7px"><img src="cid:ryzo-logo" width="32" height="32" alt="" style="vertical-align:middle;border-radius:9px"> Ryzo Bot</td>
<td align="right" style="color:#9a410c;font:bold 11px Arial,sans-serif;letter-spacing:1px">EARLY ACCESS</td></tr></table>
</td></tr>
<tr><td align="center" style="padding:34px 6% 24px">
<h1 style="margin:0 0 16px;font:bold 40px/1.1 Arial,sans-serif;letter-spacing:-1.9px;color:#211e19">You’re on <em style="font:italic 42px Georgia,serif;color:#c44b09">the list.</em></h1>
<p style="color:#534d44;font:16px/1.55 Arial,sans-serif;margin:0">${intro}</p>
</td></tr>
<tr><td align="center" style="padding:0 6%">
<a href="${filmUrl}"><img src="cid:ryzo-crew" width="490" alt="Meet the Ryzo Bot crew" style="display:block;width:100%;max-width:490px;height:auto;border-radius:16px;border:0"></a>
</td></tr>
<tr><td align="center" style="padding:20px 7% 30px">
<p style="color:#534d44;font:16px/1.55 Arial,sans-serif;margin:0 0 20px">${preview}</p>
<a href="${filmUrl}" style="display:inline-block;background:#211e19;color:#ffffff;text-decoration:none;font:bold 15px Arial,sans-serif;padding:15px 24px;border-radius:32px">▶ &nbsp; Watch the film &nbsp; · &nbsp; 0:28</a>
</td></tr>
<tr><td align="center" style="color:#645c51;border-top:1px solid #e7dfd3;padding:20px;font:14px Arial,sans-serif">Ryzo Bot by <strong>Supercharge AI</strong></td></tr>
</table>
<p style="color:#686157;font:13px/1.5 Arial,sans-serif;margin:20px 0 0">${note}</p>
</td></tr></table></body></html>`
