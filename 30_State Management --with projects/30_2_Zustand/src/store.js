import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

// persist save data in local storage
const store = (set, get) => ({
  count: 0,
  name: "zisan",
  increment: () =>
    set((state) => ({
      count: state.count + 1,
    })),
  capitalizeName: () => {
    const { name } = get();
    set({
      name: name.charAt(0).toUpperCase() + name.slice(1),
    });
  },
})
const useMyStore = create(devtools(persist(store, { name: "my-store" })));

export default useMyStore