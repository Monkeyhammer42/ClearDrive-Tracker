import { DoseEntry, SelfCheck, Settings } from "@/lib/store";
import { differenceInHours, parseISO } from "date-fns";

export type CautionStatus = 
  | "clear" 
  | "caution-dose" 
  | "warning-symptoms" 
  | "warning-recent-dose";

interface StatusResult {
  status: CautionStatus;
  message: string;
  details?: string;
  color: "neutral" | "amber" | "red";
}

export function getCautionStatus(
  doses: DoseEntry[],
  checks: SelfCheck[],
  settings: Settings
): StatusResult {
  const now = new Date();

  // 1. Check Symptoms (Self-check) - High Priority
  // Look back 8 hours for symptoms
  const recentChecks = checks.filter((c) => {
    const checkTime = parseISO(c.timestamp);
    return differenceInHours(now, checkTime) < 8;
  });

  if (recentChecks.length > 0) {
    const latestCheck = recentChecks[0];
    const isImpaired = 
      latestCheck.sleepiness >= 3 || 
      latestCheck.focus >= 3 || 
      latestCheck.coordination >= 3 || 
      latestCheck.anxiety >= 3;

    if (isImpaired) {
      return {
        status: "warning-symptoms",
        message: "You reported impairment symptoms — do not drive",
        details: "Based on your recent self-check.",
        color: "red"
      };
    }
  }

  // 2. Check Doses
  if (doses.length === 0) {
    return {
      status: "clear",
      message: "No recent doses logged",
      color: "neutral"
    };
  }

  const lastDose = doses[0]; // Assumes sorted by newest first
  const doseTime = parseISO(lastDose.timestamp);
  const hoursSinceDose = differenceInHours(now, doseTime);
  
  // Determine window based on route
  // flower -> inhaled
  // oil, capsule, other -> oral (conservative)
  const isInhaled = lastDose.route === 'flower';
  
  const windowHours = isInhaled
      ? settings.inhaledWindowHours 
      : settings.oralWindowHours;

  if (hoursSinceDose < windowHours) {
    const remainingHours = windowHours - hoursSinceDose;
    
    return {
      status: "caution-dose",
      message: "Recent dose logged — driving not recommended",
      details: `Within ${windowHours}h caution window (${remainingHours}h remaining).`,
      color: "amber"
    };
  }

  return {
    status: "clear",
    message: "No recent doses within caution window",
    details: "Always verify how you feel before driving.",
    color: "neutral"
  };
}
