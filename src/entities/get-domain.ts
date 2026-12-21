// Finds an entity's type from its ID.

/** Returns the part of an entity ID before the dot: "light.desk" gives "light". */
export function getDomain(entityId: string): string {
  return entityId.split(".")[0];
}
