import { expect, it } from "vitest";
import type { Driver, SessionUser } from "../../types/domain";
import { findOwnDriver } from "./findOwnDriver";

const driver = (id: string, name: string, phone: string) => ({ id, name, phone }) as Driver;
const user = (name: string, phone: string) => ({ profile: { name, phone } }) as SessionUser;

it("matches a driver by phone or name but never by an empty phone", () => {
  const drivers = [driver("1", "Other", ""), driver("2", "Mine", "")];
  expect(findOwnDriver(drivers, user("Mine", ""))?.id).toBe("2");
  expect(findOwnDriver(drivers, user("Unknown", ""))).toBeUndefined();
  expect(findOwnDriver([driver("3", "Old name", "081")], user("New name", "081"))?.id).toBe("3");
});
