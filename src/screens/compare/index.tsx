import { Button, Host, Row, Spacer } from '@expo/ui';
import { useMemo, useState } from 'react';
import { Text, useColorScheme, View } from 'react-native';

import { COMPARE_ALL, type PartCategory } from '@/data/categories';
import { getPartsByCategory } from '@/data/catalog';
import { colors } from '@/theme/colors';

import { CategoryStep } from './category-step';
import { PartsStep } from './parts-step';
import { ResultStep } from './result-step';

const STEP_TITLES = ['Choose a category', 'Choose parts', 'Compare'] as const;

export function CompareScreen() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<PartCategory | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [specKey, setSpecKey] = useState(COMPARE_ALL);
  useColorScheme();

  const categoryParts = useMemo(
    () => (category ? getPartsByCategory(category) : []),
    [category],
  );
  const selectedParts = categoryParts.filter((part) => selectedIds.includes(part.id));
  const canContinue =
    step === 0 ? category !== null : step === 1 ? selectedIds.length > 0 : false;

  function handleCategorySelect(next: PartCategory) {
    setCategory(next);
    setSelectedIds([]);
    setSpecKey(COMPARE_ALL);
  }

  function handleTogglePart(id: string, selected: boolean) {
    setSelectedIds((current) => {
      const has = current.includes(id);
      if (selected === has) {
        return current;
      }
      return selected ? [...current, id] : current.filter((item) => item !== id);
    });
  }

  return (
    <View
      testID="compare-wizard"
      style={{ flex: 1, backgroundColor: colors.systemBackground, padding: 16, gap: 16 }}>
      <View style={{ gap: 4 }}>
        <Text selectable style={{ color: colors.secondaryLabel }}>
          Step {step + 1} of {STEP_TITLES.length}
        </Text>
        <Text selectable style={{ color: colors.label, fontSize: 22, fontWeight: '600' }}>
          {STEP_TITLES[step]}
        </Text>
      </View>
      <View style={{ flex: 1 }}>
        {step === 0 ? (
          <CategoryStep selected={category} onSelect={handleCategorySelect} />
        ) : null}
        {step === 1 && category ? (
          <PartsStep
            parts={categoryParts}
            selectedIds={selectedIds}
            onToggle={handleTogglePart}
          />
        ) : null}
        {step === 2 && category ? (
          <ResultStep
            category={category}
            parts={selectedParts}
            specKey={specKey}
            onSpecChange={setSpecKey}
          />
        ) : null}
      </View>
      <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
        <Row spacing={12}>
          <Button
            testID="compare-back"
            variant="outlined"
            label="Back"
            disabled={step === 0}
            onPress={() => setStep((current) => current - 1)}
          />
          <Spacer flexible />
          {step < 2 ? (
            <Button
              testID="compare-next"
              label="Next"
              disabled={!canContinue}
              onPress={() => setStep((current) => current + 1)}
            />
          ) : null}
        </Row>
      </Host>
    </View>
  );
}
