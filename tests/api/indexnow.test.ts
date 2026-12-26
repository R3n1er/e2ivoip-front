/** @jest-environment node */
import fs from "node:fs";
import path from "node:path";
import { INDEXNOW_KEY, recentUrls } from "@/lib/seo/indexnow";
import { GET } from "@/app/api/cron/indexnow/route";

jest.mock("@/app/sitemap", () => ({
  __esModule: true,
  default: jest.fn(async () => [
    { url: "https://www.e2i-voip.com/neuve", lastModified: new Date() },
    { url: "https://www.e2i-voip.com/ancienne", lastModified: "2020-01-01" },
    { url: "https://www.e2i-voip.com/sans-date" },
  ]),
}));

const appel = (authorization?: string) =>
  GET(
    new Request("https://www.e2i-voip.com/api/cron/indexnow", {
      headers: authorization ? { authorization } : {},
    }),
  );

describe("IndexNow", () => {
  const env = process.env;
  const fetchMock = jest.fn();

  beforeEach(() => {
    process.env = { ...env, CRON_SECRET: "test-cron", VERCEL_ENV: "production" };
    fetchMock.mockReset().mockResolvedValue({ ok: true, status: 200 });
    global.fetch = fetchMock as unknown as typeof fetch;
  });
  afterAll(() => {
    process.env = env;
  });

  it("publie le fichier de clé à la racine", () => {
    expect(INDEXNOW_KEY).toMatch(/^[a-f0-9]{32}$/);
    expect(
      fs
        .readFileSync(path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`), "utf8")
        .trim(),
    ).toBe(INDEXNOW_KEY);
  });

  it("ne retient que les pages modifiées dans la fenêtre", () => {
    const maintenant = new Date("2026-12-26T12:00:00Z");
    expect(
      recentUrls(
        [
          { url: "a", lastModified: "2026-12-24" },
          { url: "b", lastModified: "2026-12-01" },
          { url: "c" },
        ],
        maintenant,
      ),
    ).toEqual(["a"]);
  });

  it("refuse un appel sans le bon secret, ou sans secret configuré", async () => {
    expect((await appel()).status).toBe(401);
    expect((await appel("Bearer faux")).status).toBe(401);
    delete process.env.CRON_SECRET;
    expect((await appel("Bearer undefined")).status).toBe(401);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("signale les pages récentes à IndexNow", async () => {
    const reponse = await appel("Bearer test-cron");
    expect(reponse.status).toBe(200);
    expect(await reponse.json()).toEqual({ submitted: 1 });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.indexnow.org/indexnow");
    expect(JSON.parse(init.body)).toEqual({
      host: "www.e2i-voip.com",
      key: INDEXNOW_KEY,
      urlList: ["https://www.e2i-voip.com/neuve"],
    });
  });

  it("n'envoie rien hors production", async () => {
    process.env.VERCEL_ENV = "preview";
    expect(await (await appel("Bearer test-cron")).json()).toEqual({ submitted: 0 });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("remonte un refus d'IndexNow", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 403 });
    expect((await appel("Bearer test-cron")).status).toBe(502);
  });
});
