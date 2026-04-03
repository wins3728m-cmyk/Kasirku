import { prisma } from '@/lib/prisma';

type AuditInput = {
  userId?: string;
  action: string;
  entity: string;
  entityId: string;
  payload?: Record<string, unknown>;
  ipAddress?: string;
};

export async function writeAuditLog(input: AuditInput) {
  await prisma.auditLog.create({
    data: {
      userId: input.userId,
      action: input.action,
      entity: input.entity,
      entityId: input.entityId,
      payload: input.payload,
      ipAddress: input.ipAddress
    }
  });
}
