import { Button, Host, Row, Spacer } from '@expo/ui';
import { useMemo, useRef, useState } from 'react';
import { Text, useColorScheme, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeOut, useReducedMotion } from 'react-native-reanimated';

import { COMPARE_ALL, type PartCategory } from '@/data/categories';
import { getPartsByCategory } from '@/data/catalog';
import { colors } from '@/theme/colors';

import { CategoryStep } from './category-step';
import { PartsStep } from './parts-step';
import { ResultStep } from './result-step';

const STEP_TITLES = ['Choose a category', 'Choose parts', 'Compare'] as const;
const STEP_FADE_MS = 300;
const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

export function CompareScreen() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<PartCategory | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [specKey, setSpecKey] = useState(COMPARE_ALL);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const skipEnter = useRef(true);
  const reducedMotion = useReducedMotion();
  useColorScheme();

  const fadeMs = reducedMotion ? 150 : STEP_FADE_MS;
  const transitionMs = reducedMotion ? fadeMs : fadeMs * 2;
  const entering = useMemo(
    () =>
      reducedMotion
        ? FadeIn.duration(fadeMs).easing(EASE_OUT)
        : FadeIn.duration(fadeMs).delay(fadeMs).easing(EASE_OUT),
    [fadeMs, reducedMotion],
  );
  const exiting = useMemo(() => FadeOut.duration(fadeMs).easing(EASE_OUT), [fadeMs]);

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

  function goToStep(next: number) {
    if (isTransitioning || next === step) {
      return;
    }
    skipEnter.current = false;
    setIsTransitioning(true);
    setStep(next);
    setTimeout(() => setIsTransitioning(false), transitionMs);
  }

  return (
    <View
      testID="compare-wizard"
      style={{ flex: 1, backgroundColor: colors.systemBackground, padding: 16, gap: 16 }}>
      <View style={{ flex: 1, overflow: 'hidden' }}>
        <Animated.View
          key={step}
          entering={skipEnter.current ? undefined : entering}
          exiting={exiting}
          style={{ flex: 1, gap: 16 }}>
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
        </Animated.View>
      </View>
      <Host matchContents={{ vertical: true }} style={{ width: '100%' }}>
        <Row spacing={12}>
          <Button
            testID="compare-back"
            variant="outlined"
            label="Back"
            disabled={step === 0 || isTransitioning}
            onPress={() => goToStep(step - 1)}
          />
          <Spacer flexible />
          {step < 2 ? (
            <Button
              testID="compare-next"
              label="Next"
              disabled={!canContinue || isTransitioning}
              onPress={() => goToStep(step + 1)}
            />
          ) : null}
        </Row>
      </Host>
    </View>
  );
}
