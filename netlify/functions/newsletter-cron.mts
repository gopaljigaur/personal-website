// Vercel ran this from vercel.json's crons; Netlify runs it as a scheduled function.
export default async () => {
  const res = await fetch(`${process.env.URL}/api/cron/newsletter`, {
    headers: { authorization: `Bearer ${process.env.CRON_SECRET}` },
  })
  if (!res.ok) throw new Error(`newsletter cron: ${res.status} ${await res.text()}`)
}

export const config = { schedule: '0 9 * * *' }
