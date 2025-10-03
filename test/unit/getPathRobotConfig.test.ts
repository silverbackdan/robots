import fsp from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { getPathRobotConfig } from '../../src/runtime/server/composables/getPathRobotConfig'

describe('generateRobotsTxt', () => {
  it('non helpful bots but indexable', async () => {
    // Mock H3 event and context
    const createMockEvent = (userAgent: string) => ({
      context: {
        robots: {
          isBot: false,
          userAgent,
          detectionMethod: 'server' as const,
        },
      },
    })

    const robotsTxt = await fsp.readFile('./test/fixtures/nonHelpfulBots.txt', { encoding: 'utf-8' })
    const config = getPathRobotConfig(robotsTxt)
    expect(config.indexable).toEqual(true)
  })
})
