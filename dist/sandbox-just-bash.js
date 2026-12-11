import { Sandbox as JustBashSandbox } from "just-bash";
const MOUNT = "/home/user/project";
export async function createJustBashSandbox(dir) {
    const jb = await JustBashSandbox.create({
        overlayRoot: dir,
    });
    return {
        type: "just-bash",
        workingDirectory: dir,
        async readFile(p) {
            const virtualPath = `${MOUNT}/${p}`;
            return jb.readFile(virtualPath);
        },
        async exec(command) {
            const cmd = await jb.runCommand(command, { cwd: MOUNT });
            const finished = await cmd.wait();
            // console.error(`
            //   Just-Bash Command executed -> ${command} \nagainst ${MOUNT}\n
            //   Just-Bash Command output -> ${await cmd.output()}
            //   `);
            return {
                stdout: await cmd.output(),
                exitCode: finished.exitCode,
            };
        },
        async stop() { },
    };
}
//# sourceMappingURL=sandbox-just-bash.js.map