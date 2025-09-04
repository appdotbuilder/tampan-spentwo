import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createUserInputSchema,
  createSekolahInputSchema,
  createGuruInputSchema,
  createKelasInputSchema,
  createSiswaInputSchema,
  createBankInputSchema,
  createJenisRekeningInputSchema,
  createRekeningSiswaInputSchema,
  createTransaksiInputSchema,
  createLogSistemInputSchema,
  createHarapanSiswaInputSchema,
  createBadgesSiswaInputSchema,
  statusVerifikasiSchema,
} from './schema';

// Import handlers
import { createUser } from './handlers/create_user';
import { getUsers } from './handlers/get_users';
import { createSekolah } from './handlers/create_sekolah';
import { getSekolah } from './handlers/get_sekolah';
import { createGuru } from './handlers/create_guru';
import { getGuru } from './handlers/get_guru';
import { createKelas } from './handlers/create_kelas';
import { getKelas } from './handlers/get_kelas';
import { createSiswa } from './handlers/create_siswa';
import { getSiswa } from './handlers/get_siswa';
import { createBank } from './handlers/create_bank';
import { getBank } from './handlers/get_bank';
import { createJenisRekening } from './handlers/create_jenis_rekening';
import { getJenisRekening } from './handlers/get_jenis_rekening';
import { createRekeningSiswa } from './handlers/create_rekening_siswa';
import { getRekeningSiswa } from './handlers/get_rekening_siswa';
import { createTransaksi } from './handlers/create_transaksi';
import { getTransaksi } from './handlers/get_transaksi';
import { updateTransaksiStatus } from './handlers/update_transaksi_status';
import { createLogSistem } from './handlers/create_log_sistem';
import { getLogSistem } from './handlers/get_log_sistem';
import { createHarapanSiswa } from './handlers/create_harapan_siswa';
import { getHarapanSiswa } from './handlers/get_harapan_siswa';
import { createBadgesSiswa } from './handlers/create_badges_siswa';
import { getBadgesSiswa } from './handlers/get_badges_siswa';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User routes
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),
  getUsers: publicProcedure
    .query(() => getUsers()),

  // Sekolah routes
  createSekolah: publicProcedure
    .input(createSekolahInputSchema)
    .mutation(({ input }) => createSekolah(input)),
  getSekolah: publicProcedure
    .query(() => getSekolah()),

  // Guru routes
  createGuru: publicProcedure
    .input(createGuruInputSchema)
    .mutation(({ input }) => createGuru(input)),
  getGuru: publicProcedure
    .query(() => getGuru()),

  // Kelas routes
  createKelas: publicProcedure
    .input(createKelasInputSchema)
    .mutation(({ input }) => createKelas(input)),
  getKelas: publicProcedure
    .query(() => getKelas()),

  // Siswa routes
  createSiswa: publicProcedure
    .input(createSiswaInputSchema)
    .mutation(({ input }) => createSiswa(input)),
  getSiswa: publicProcedure
    .query(() => getSiswa()),

  // Bank routes
  createBank: publicProcedure
    .input(createBankInputSchema)
    .mutation(({ input }) => createBank(input)),
  getBank: publicProcedure
    .query(() => getBank()),

  // Jenis Rekening routes
  createJenisRekening: publicProcedure
    .input(createJenisRekeningInputSchema)
    .mutation(({ input }) => createJenisRekening(input)),
  getJenisRekening: publicProcedure
    .query(() => getJenisRekening()),

  // Rekening Siswa routes
  createRekeningSiswa: publicProcedure
    .input(createRekeningSiswaInputSchema)
    .mutation(({ input }) => createRekeningSiswa(input)),
  getRekeningSiswa: publicProcedure
    .query(() => getRekeningSiswa()),

  // Transaksi routes
  createTransaksi: publicProcedure
    .input(createTransaksiInputSchema)
    .mutation(({ input }) => createTransaksi(input)),
  getTransaksi: publicProcedure
    .query(() => getTransaksi()),
  updateTransaksiStatus: publicProcedure
    .input(z.object({
      transaksiId: z.number(),
      status: statusVerifikasiSchema,
      catatanPenolakan: z.string().nullable().optional(),
    }))
    .mutation(({ input }) => updateTransaksiStatus(
      input.transaksiId, 
      input.status, 
      input.catatanPenolakan
    )),

  // Log Sistem routes
  createLogSistem: publicProcedure
    .input(createLogSistemInputSchema)
    .mutation(({ input }) => createLogSistem(input)),
  getLogSistem: publicProcedure
    .query(() => getLogSistem()),

  // Harapan Siswa routes
  createHarapanSiswa: publicProcedure
    .input(createHarapanSiswaInputSchema)
    .mutation(({ input }) => createHarapanSiswa(input)),
  getHarapanSiswa: publicProcedure
    .query(() => getHarapanSiswa()),

  // Badges Siswa routes
  createBadgesSiswa: publicProcedure
    .input(createBadgesSiswaInputSchema)
    .mutation(({ input }) => createBadgesSiswa(input)),
  getBadgesSiswa: publicProcedure
    .query(() => getBadgesSiswa()),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
  console.log('TAMPAN SPENTWO V.1 - Student Savings Application');
  console.log('Available endpoints:');
  console.log('- Users: createUser, getUsers');
  console.log('- Sekolah: createSekolah, getSekolah');
  console.log('- Guru: createGuru, getGuru');
  console.log('- Kelas: createKelas, getKelas');
  console.log('- Siswa: createSiswa, getSiswa');
  console.log('- Bank: createBank, getBank');
  console.log('- Jenis Rekening: createJenisRekening, getJenisRekening');
  console.log('- Rekening Siswa: createRekeningSiswa, getRekeningSiswa');
  console.log('- Transaksi: createTransaksi, getTransaksi, updateTransaksiStatus');
  console.log('- Log Sistem: createLogSistem, getLogSistem');
  console.log('- Harapan Siswa: createHarapanSiswa, getHarapanSiswa');
  console.log('- Badges Siswa: createBadgesSiswa, getBadgesSiswa');
}

start();