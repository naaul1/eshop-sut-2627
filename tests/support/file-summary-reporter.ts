import path from 'node:path';
import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';

interface FileSummary {
  passed: number;
  failed: number;
  skipped: number;
  interrupted: number;
  total: number;
  durationMs: number;
}

function emptySummary(): FileSummary {
  return { passed: 0, failed: 0, skipped: 0, interrupted: 0, total: 0, durationMs: 0 };
}

function finalStatus(test: TestCase, result: TestResult): keyof Omit<FileSummary, 'total' | 'durationMs'> {
  if (result.status === 'interrupted') return 'interrupted';
  if (result.status === 'skipped') return 'skipped';
  if (result.status === test.expectedStatus) return 'passed';
  return 'failed';
}

class FileSummaryReporter implements Reporter {
  private suite?: Suite;
  private startTime = Date.now();
  private globalErrors = 0;

  printsToStdio(): boolean {
    return true;
  }

  onBegin(_config: FullConfig, suite: Suite): void {
    this.suite = suite;
    this.startTime = Date.now();
    console.log(`Running ${suite.allTests().length} tests...`);
  }

  onError(): void {
    this.globalErrors += 1;
  }

  onEnd(_result: FullResult): void {
    const summaries = new Map<string, FileSummary>();

    for (const test of this.suite?.allTests() ?? []) {
      const result = test.results[test.results.length - 1];
      if (!result) continue;

      const file = path.relative(process.cwd(), test.location.file);
      const summary = summaries.get(file) ?? emptySummary();
      summary[finalStatus(test, result)] += 1;
      summary.total += 1;
      summary.durationMs += result.duration;
      summaries.set(file, summary);
    }

    console.log('\nKet qua theo file:');
    for (const [file, summary] of [...summaries.entries()].sort(([a], [b]) => a.localeCompare(b))) {
      const parts = [`${summary.passed} passed`, `${summary.failed} failed`];
      if (summary.skipped > 0) parts.push(`${summary.skipped} skipped`);
      if (summary.interrupted > 0) parts.push(`${summary.interrupted} interrupted`);
      console.log(`  ${file}: ${parts.join(', ')} (${(summary.durationMs / 1000).toFixed(1)}s)`);
    }

    const totals = [...summaries.values()].reduce(
      (acc, summary) => {
        acc.passed += summary.passed;
        acc.failed += summary.failed;
        acc.skipped += summary.skipped;
        acc.interrupted += summary.interrupted;
        acc.total += summary.total;
        return acc;
      },
      emptySummary(),
    );

    const totalParts = [`${totals.passed} passed`, `${totals.failed} failed`];
    if (totals.skipped > 0) totalParts.push(`${totals.skipped} skipped`);
    if (totals.interrupted > 0) totalParts.push(`${totals.interrupted} interrupted`);

    console.log(
      `\nTong: ${totals.total} test, ${totalParts.join(', ')} (${(
        (Date.now() - this.startTime) /
        1000
      ).toFixed(1)}s)`,
    );
    if (this.globalErrors > 0) {
      console.log(`Loi he thong: ${this.globalErrors}`);
    }
    console.log('Chi tiet tung assertion: playwright-report/index.html\n');
  }
}

export default FileSummaryReporter;
