import { PartiesStore } from "../store/parties.store";
import type { IPoliticalParty } from "../types";
import { generateUuid } from "../utils/generate-uuid";

class PartyServe {
    private readonly partyStore: PartiesStore;

    constructor() {
        this.partyStore = new PartiesStore();
    }

    getAll(): IPoliticalParty[] {
        return this.partyStore.getAll();
    }

    addParty(name: string, color: string, borderColor: string): IPoliticalParty {
        const newParty: IPoliticalParty = {
            id: generateUuid(),
            name,
            color,
            borderColor,
            votes: 0
        }

        this.partyStore.addParty(newParty);
        return newParty;
    }

    update(id: string, updates: Partial<IPoliticalParty>): IPoliticalParty | null {
        const party = this.partyStore.findById(id);

        if (!party) {
            return null;
        }

        if (updates.name !== undefined) {
            party.name = updates.name;
        }

        if (updates.color !== undefined) {
            party.color = updates.color;
        }

        if (updates.borderColor !== undefined) {
            party.borderColor = updates.borderColor;
        }

        if (updates.votes !== undefined) {
            party.votes = updates.votes;
        }

        return party;
    }


    delete(id: string) {
        return this.partyStore.deleteParty(id);
    }

    incrementVotes(id: string): IPoliticalParty | null {
        const party = this.partyStore.findById(id);
        if (!party) return null;

        party.votes += 1;
        return party;
    }

    decrementVotes(id: string): IPoliticalParty | null {
        const party = this.partyStore.findById(id);
        if (!party) return null;

        party.votes -= 1;
        return party;
    }


}

export const partyService = new PartyServe();