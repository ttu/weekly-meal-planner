import { bytesToHex } from '@noble/hashes/utils'
import { isOk } from '@/shared/types/result'
import { fakeRandom } from '@/features/sync/domain/fake-random'
import { memberKeyOf, newIdentity, type Identity } from '@/features/sync/domain/identity'
import {
  applyOp,
  householdIdFor,
  opToHex,
  signDeletion,
  signOp,
  type DeletionProof,
  type Membership,
  type OpBody,
  type SignedOp,
} from '@/features/sync/domain/membership'

const pub = (i: Identity) => ({ sign: memberKeyOf(i), box: bytesToHex(i.box.publicKey) })
const SEALED = 'ab'.repeat(48)

/**
 * A Household's membership log as an admin writes it, for testing the relay
 * with real signed operations. Each op is built on the last one made, so a test
 * sends them in the order they were made; a refused one can be sent again.
 */
export const testHousehold = (seed = 'household') => {
  const random = fakeRandom(seed)
  const admin = newIdentity(random)
  const nonce = bytesToHex(random(32))
  const board = householdIdFor(memberKeyOf(admin), nonce)
  const apply = (state: Membership | undefined, op: SignedOp): Membership => {
    const next = applyOp(state, op)
    if (!isOk(next)) throw new Error(`test op refused: ${next.error}`)
    return next.value
  }
  const genesisOp = signOp(
    { kind: 'create', household: board, nonce, prev: undefined, admin: pub(admin), epoch: 1 },
    admin,
  )
  let state = apply(undefined, genesisOp)
  const next = (body: Record<string, unknown>, signer: Identity = admin): string => {
    const op = signOp({ household: board, prev: state.head, ...body } as OpBody, signer)
    state = apply(state, op)
    return opToHex(op)
  }
  const plainMembers = (): string[] =>
    Object.entries(state.members)
      .filter(([, m]) => m.role === 'member')
      .map(([k]) => k)
  const removal = () => {
    const member = plainMembers().at(-1)
    if (member === undefined) throw new Error('nobody to remove')
    const keys = Object.keys(state.members)
      .filter((k) => k !== member)
      .map((k) => ({ member: k, sealed: SEALED }))
    return { kind: 'remove', member, epoch: state.epoch + 1, keys }
  }
  return {
    board,
    admin,
    genesis: opToHex(genesisOp),
    /** A new plain Member, with a (fake) key for every epoch so far. */
    add: (who: Identity = newIdentity(random)): string =>
      next({
        kind: 'add',
        member: { ...pub(who), role: 'member' },
        keys: Array.from({ length: state.epoch }, (_, i) => ({ epoch: i + 1, sealed: SEALED })),
      }),
    /** Removes the newest plain Member; the caller adds one first. */
    remove: (): string => next(removal()),
    /** The same removal signed by someone else, left out of the log: the relay should refuse it. */
    removeAs: (signer: Identity): string =>
      opToHex(signOp({ household: board, prev: state.head, ...removal() } as OpBody, signer)),
    deletion: (signer: Identity = admin): DeletionProof => signDeletion(state, signer),
    membership: () => state,
  }
}
