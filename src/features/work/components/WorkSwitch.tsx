import { Container } from "@/components/layout/Container";
import { TabNav } from "@/components/ui/TabNav";
import { NAV_LABELS } from "@/constants/copy";
import type { WorkSwitchProps } from "@/features/work/types";

/** The Work index tabs: All · Brand work · Side projects, with counts. */
export function WorkSwitch({ tabs }: WorkSwitchProps) {
  return (
    <Container>
      <TabNav label={NAV_LABELS.workSections} items={tabs} />
    </Container>
  );
}
