import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Icon, Text} from 'react-native-paper';
import {Header} from '../components/Header';
import {POSButton} from '../components/POSButton';
import {
  formatReportDate,
  getInventoryReportMasters,
  groupInventoryReportsByPeriod,
  type InventoryReportMasterDto,
} from '../services/inventoryService';
import {API_BASE_URL} from '../services/apiConfig';
import {colors} from '../theme/colors';
import {useResponsive} from '../utils/responsive';
import type {RootStackParamList} from '../navigation/types';

const RIBBON_COLOR = '#8B0000';

type Props = NativeStackScreenProps<RootStackParamList, 'InventoryReportsList'>;

type ReportRibbon = 'Today' | 'Yesterday';

interface ReportSection {
  key: string;
  title: string;
  reports: InventoryReportMasterDto[];
  ribbon?: ReportRibbon;
}

function SectionHeader({title}: {title: string}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionLine} />
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionLine} />
    </View>
  );
}

function ReportRibbonBanner({label}: {label: ReportRibbon}) {
  return (
    <View style={styles.ribbon}>
      <Text style={styles.ribbonText}>{label}</Text>
    </View>
  );
}

function ReportCard({
  report,
  ribbon,
  spacing,
  onPress,
}: {
  report: InventoryReportMasterDto;
  ribbon?: ReportRibbon;
  spacing: number;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.reportCard,
        {
          padding: spacing,
          opacity: pressed ? 0.85 : 1,
        },
      ]}>
      {ribbon ? <ReportRibbonBanner label={ribbon} /> : null}
      <View style={[styles.reportMeta, ribbon ? styles.reportMetaWithRibbon : null]}>
        <Text style={styles.metaLine}>
          Report Date:{' '}
          <Text style={styles.metaValue}>
            {formatReportDate(report.reportDate)}
          </Text>
        </Text>
        <Text style={styles.metaLine}>
          Submitted By:{' '}
          <Text style={styles.metaValue}>{report.submittedBy}</Text>
        </Text>
      </View>
      <View style={styles.chevronWrap}>
        <Icon source="chevron-right" size={24} color={colors.primary} />
      </View>
    </Pressable>
  );
}

export function InventoryReportsListScreen({navigation}: Props) {
  const {spacing} = useResponsive();
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reports, setReports] = useState<InventoryReportMasterDto[]>([]);

  const loadReports = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const masters = await getInventoryReportMasters();
      setReports(masters);
    } catch (error) {
      console.error('Error loading inventory report masters:', error);
      setLoadError(
        `Unable to load inventory reports from ${API_BASE_URL}. ` +
          'Ensure the API is running (dotnet run) and rebuild the app after native config changes.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const sections = useMemo((): ReportSection[] => {
    const grouped = groupInventoryReportsByPeriod(reports);
    const result: ReportSection[] = [];

    if (grouped.today.length > 0) {
      result.push({
        key: 'today',
        title: 'Today',
        reports: grouped.today,
        ribbon: 'Today',
      });
    }
    if (grouped.yesterday.length > 0) {
      result.push({
        key: 'yesterday',
        title: 'Yesterday',
        reports: grouped.yesterday,
        ribbon: 'Yesterday',
      });
    }
    if (grouped.lastWeek.length > 0) {
      result.push({
        key: 'lastWeek',
        title: 'Last Week',
        reports: grouped.lastWeek,
      });
    }
    if (grouped.thisMonth.length > 0) {
      result.push({
        key: 'thisMonth',
        title: 'This Month',
        reports: grouped.thisMonth,
      });
    }
    if (grouped.lastMonth.length > 0) {
      result.push({
        key: 'lastMonth',
        title: 'Last Month',
        reports: grouped.lastMonth,
      });
    }

    return result;
  }, [reports]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSelectReport = useCallback(
    (reportId: number) => {
      navigation.navigate('InventoryReportDetail', {reportId});
    },
    [navigation],
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Header title="Inventory Reports" compact />
        <View style={styles.centerWrap}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text variant="bodyLarge" style={styles.loadingText}>
            Loading reports...
          </Text>
        </View>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.container}>
        <Header title="Inventory Reports" compact />
        <View style={styles.centerWrap}>
          <Text variant="bodyLarge" style={styles.errorText}>
            {loadError}
          </Text>
        </View>
        <View style={[styles.actions, {paddingHorizontal: spacing}]}>
          <POSButton
            label="Back"
            icon="arrow-left"
            mode="outlined"
            color={colors.primary}
            onPress={handleBack}
          />
          <POSButton
            label="Retry"
            icon="refresh"
            color={colors.accent}
            onPress={loadReports}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Inventory Reports" compact />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          {padding: spacing, gap: spacing * 0.75},
        ]}
        showsVerticalScrollIndicator={false}>
        {sections.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Icon
              source="file-document-outline"
              size={48}
              color={colors.textSecondary}
            />
            <Text variant="titleMedium" style={styles.emptyTitle}>
              No reports found
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtitle}>
              Submit an inventory report to see it listed here.
            </Text>
          </View>
        ) : (
          sections.map(section => (
            <View key={section.key} style={styles.section}>
              <SectionHeader title={section.title} />
              {section.reports.map(report => (
                <ReportCard
                  key={report.reportId}
                  report={report}
                  ribbon={section.ribbon}
                  spacing={spacing}
                  onPress={() => handleSelectReport(report.reportId)}
                />
              ))}
            </View>
          ))
        )}
      </ScrollView>

      <View style={[styles.actions, {paddingHorizontal: spacing}]}>
        <POSButton
          label="Back"
          icon="arrow-left"
          mode="outlined"
          color={colors.primary}
          onPress={handleBack}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centerWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 24,
  },
  loadingText: {
    color: colors.textSecondary,
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 8,
  },
  section: {
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
    marginBottom: 2,
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 0.3,
  },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 48,
  },
  emptyTitle: {
    color: colors.text,
    fontWeight: '700',
    marginTop: 8,
  },
  emptySubtitle: {
    color: colors.textSecondary,
    textAlign: 'center',
  },
  reportCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderLeftColor: colors.secondary,
    position: 'relative',
    overflow: 'hidden',
  },
  ribbon: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: RIBBON_COLOR,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 4,
    borderBottomLeftRadius: 10,
    minWidth: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ribbonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
  },
  reportMeta: {
    gap: 6,
    paddingRight: 28,
  },
  reportMetaWithRibbon: {
    paddingTop: 4,
    paddingRight: 96,
  },
  metaLine: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  metaValue: {
    color: colors.text,
    fontWeight: '600',
  },
  chevronWrap: {
    position: 'absolute',
    right: 12,
    bottom: 14,
  },
  actions: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    paddingVertical: 12,
    gap: 8,
  },
});
