const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const fetchMockData = async () => {
  await delay(600)

  return {
    posts: [
      {
        id: 'post-1',
        content: 'Launching a new product teaser for the weekend campaign.',
        platformIds: ['platform-instagram', 'platform-facebook'],
        published: true,
        createdAt: '2026-07-20T09:00:00.000Z',
      },
      {
        id: 'post-2',
        content: 'Sharing a quick behind-the-scenes story from our studio.',
        platformIds: ['platform-twitter'],
        published: false,
        createdAt: '2026-07-21T14:00:00.000Z',
      },
    ],
    platforms: [
      {
        id: 'platform-instagram',
        name: 'Instagram',
        active: true,
        color: '#E1306C',
      },
      {
        id: 'platform-facebook',
        name: 'Facebook',
        active: true,
        color: '#1877F2',
      },
      {
        id: 'platform-twitter',
        name: 'Twitter',
        active: false,
        color: '#1DA1F2',
      },
    ],
  }
}
