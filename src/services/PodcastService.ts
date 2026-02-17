import { DataSource } from 'typeorm'

export class PodcastService {
  constructor(private readonly dataSource: DataSource) {}

  async getPodcastProgramById(podcastProgramId: string) {
    const rows = await this.dataSource.query(
      `SELECT id, podcast_id, title, list_price, published_at FROM podcast_program WHERE id = $1 LIMIT 1`,
      [podcastProgramId],
    )
    return rows[0] || null
  }

  async getPodcastProgramAudios(podcastProgramId: string) {
    return this.dataSource.query(
      `SELECT id, podcast_program_id, url, mime_type FROM podcast_program_audio WHERE podcast_program_id = $1`,
      [podcastProgramId],
    )
  }
}
