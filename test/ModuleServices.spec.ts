import { ActivityService } from '../src/services/ActivityService'
import { AppointmentService } from '../src/services/AppointmentService'
import { PodcastService } from '../src/services/PodcastService'
import { ProgramService } from '../src/services/ProgramService'
import { TriggerService } from '../src/services/TriggerService'

describe('Other domain services', () => {
  it('calls expected SQL for program/podcast/activity/appointment/trigger', async () => {
    const query = jest.fn().mockResolvedValue([{ id: 'id-1' }])
    const dataSource = { query } as any

    const programService = new ProgramService(dataSource)
    const podcastService = new PodcastService(dataSource)
    const activityService = new ActivityService(dataSource)
    const appointmentService = new AppointmentService(dataSource)
    const triggerService = new TriggerService(dataSource)

    await programService.getProgramById('program-1')
    await programService.getProgramPlanById('plan-1')
    await podcastService.getPodcastProgramById('podcast-program-1')
    await activityService.getActivityTicketById('activity-ticket-1')
    await appointmentService.getAppointmentPlanById('appointment-plan-1')
    await triggerService.markOrderProductDelivered('op-1')

    expect(query).toHaveBeenCalledTimes(6)
  })
})
