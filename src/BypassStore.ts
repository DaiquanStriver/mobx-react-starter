import { makeAutoObservable, runInAction } from "mobx";

export type Truck = { id: number; plate: string; miles: number; bypassed: boolean };

class BypassStore {
  trucks: Truck[] = [
    { id: 1, plate: "PA-8842", miles: 120, bypassed: false },
    { id: 2, plate: "OH-2231", miles: 340, bypassed: true },
  ];
  loading = false;

  constructor() {
    // Auto-classifies members: fields -> observable, methods -> action,
    // getters -> computed. Runs once per instance.
    makeAutoObservable(this);
  }

  // Direct mutation is the point: MobX tracks property access via a proxy, so a
  // plain assignment IS the update — no spread / immutable-copy ceremony.
  toggleBypass(id: number) {
    const truck = this.trucks.find((t) => t.id === id);
    if (truck) truck.bypassed = !truck.bypassed;
  }

  // Everything after `await` runs outside the original action tick, so the
  // post-await mutations must be re-wrapped with runInAction (strict mode).
  async refreshTrucks() {
    this.loading = true;
    const data = await fakeApi();
    runInAction(() => {
      this.trucks = data;
      this.loading = false;
    });
  }

  // Getters become cached `computed` values: they recompute only when an
  // observable they read actually changes — no manual dependency array.
  get bypassedCount() {
    return this.trucks.filter((t) => t.bypassed).length;
  }

  get totalMiles() {
    return this.trucks.reduce((sum, t) => sum + t.miles, 0);
  }
}

// Stand-in for a real async API call.
function fakeApi(): Promise<Truck[]> {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve([
          { id: 1, plate: "PA-8842", miles: 200, bypassed: true },
          { id: 3, plate: "TX-5590", miles: 90, bypassed: false },
        ]),
      600
    )
  );
}

// Single global store instance — a MobX store is just a class instance, no
// Provider needed for one store.
export const bypassStore = new BypassStore();
