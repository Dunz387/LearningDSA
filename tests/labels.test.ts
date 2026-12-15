import { describe, expect, it } from 'vitest';
import { getParsedJavaFile, listJavaFiles } from '../src/components/code-block';
import { DEMO_REGISTRY } from '../src/viz/registry';

describe('Java source annotations and step.line label mapping', () => {
  it('strips all //@ markers cleanly from all 22 displayed Java files', () => {
    const files = listJavaFiles();
    expect(files.length).toBe(22);
    for (const fname of files) {
      const parsed = getParsedJavaFile(fname);
      expect(parsed).toBeDefined();
      expect(parsed!.cleanCode).not.toContain('//@');
      expect(Object.keys(parsed!.labelMap).length).toBeGreaterThan(0);
      expect(parsed!.blocks.length).toBeGreaterThan(0);
    }
  });

  it('resolves every step.line emitted across all 18 demos and presets to a valid Java line number', () => {
    expect(Object.keys(DEMO_REGISTRY).length).toBe(18);

    for (const [demoId, config] of Object.entries(DEMO_REGISTRY)) {
      const inputs = new Set<string>([config.defaultInput, ...config.presets.map((p) => p.input)]);
      for (const inp of inputs) {
        const steps = config.generate(inp);
        expect(steps.length, `Demo ${demoId} produced 0 steps for "${inp}"`).toBeGreaterThan(0);
        for (const step of steps) {
          const targetFile = config.getJavaFile(step);
          const parsed = getParsedJavaFile(targetFile);
          expect(parsed, `Missing Java file ${targetFile}`).toBeDefined();
          const lineNum = parsed!.labelMap[step.line];
          expect(
            lineNum,
            `Label "${step.line}" emitted by demo "${demoId}" was not found in ${targetFile}`
          ).toBeGreaterThan(0);
          expect(lineNum).toBeLessThanOrEqual(parsed!.lines.length);
        }
      }
    }
  });
});
