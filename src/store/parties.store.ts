import { createDefaultParties } from "../data/default-parties.data";
import type { IPoliticalParty } from "../types";

interface IPartiesState {
    parties: IPoliticalParty[];
}

export class PartiesStore {

    private state: IPartiesState = {
        parties: createDefaultParties()
    }

    getAll(): IPoliticalParty[] {
        return this.state.parties;
    }

    findById(id: string): IPoliticalParty | undefined {
        return this.state.parties.find((party) => party.id === id);
    }

    addParty(party: IPoliticalParty): void {
        this.state.parties.push(party);
    }

    updateParty(party: IPoliticalParty): void {
        this.state.parties = this.state.parties.map((p) =>
            p.id === party.id ? party : p
        );
    }

    deleteParty(id: string): boolean {
        const initialLength = this.state.parties.length;
        this.state.parties = this.state.parties.filter((p) => p.id !== id);
        return initialLength !== this.state.parties.length;
    }

    // incrementVotes(id: string): boolean {
    //     const party = this.findById(id);
    //     if (!party) return false;
    //     party.votes += 1;
    //     return true;
    // }

    // decrementVotes(id: string): boolean {
    //     const party = this.findById(id);
    //     if (!party) return false;
    //     party.votes -= 1;
    //     return true;
    // }

    reset(): void {
        this.state.parties = createDefaultParties();
    }

}

