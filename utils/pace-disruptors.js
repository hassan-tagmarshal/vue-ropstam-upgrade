/**
 * Utility functions for processing pace disruptors data
 */

/**
 * Calculate recovery time in minutes between problem start and resolution
 * @param {String} problemTime - Time when the group became a problem
 * @param {String} recoveryTime - Time when the group was no longer a problem
 * @returns {Number} - Recovery time in minutes
 */
export const calculateRecoveryTime = (problemTime, recoveryTime) => {
  if (!problemTime || !recoveryTime) return 0;
  
  // Convert time strings to minutes
  const problemMinutes = convertTimeToMinutes(problemTime);
  const recoveryMinutes = convertTimeToMinutes(recoveryTime);
  
  return recoveryMinutes - problemMinutes;
};

/**
 * Convert time string (HH:MM) to minutes
 * @param {String} timeString - Time in format HH:MM
 * @returns {Number} - Total minutes
 */
export const convertTimeToMinutes = (timeString) => {
  if (!timeString) return 0;
  
  // Handle different time formats (HH:MM or HH;MM)
  const cleanTimeString = timeString.replace(';', ':');
  const [hours, minutes] = cleanTimeString.split(':').map(Number);
  
  return (hours * 60) + minutes;
};

/**
 * Format disruptor alert status
 * @param {Object} message - Message object with status
 * @returns {String} - Formatted status
 */
export const formatDisruptorAlertStatus = (message) => {
  if (!message || !message.status) return 'N/A';
  
  return message.status === 'pending' ? 'Received' : message.status;
};

/**
 * Process raw pace disruptors data
 * @param {Array} data - Raw pace disruptors data from API
 * @returns {Array} - Processed data
 */
export const processPaceDisruptorsData = (data) => {
  if (!data || !Array.isArray(data)) return [];
  
  // Check if data is nested in an array (new structure)
  const dataToProcess = Array.isArray(data[0]) ? data[0] : data;
  
  return dataToProcess.map(item => {
    // Handle new data structure
    if (item.minutesToRecovery !== undefined) {
      return {
        ...item,
        tag: item.tag,
        location: item.disruptorLocation,
        hole: item.startHole?.replace('Hole ', '') || '',
        time: item.timeOfDisruptor,
        endtime: item.endTime,
        interventions: {
          timeOfFirst: item.timeOfFirstIntervention,
          user: item.username,
          text1: item.interventions?.[0] || '-',
          text2: item.interventions?.[1] || '-',
          text3: item.interventions?.[2] || '-',
          notes: item.interventions || []
        },
        recovery: {
          time: Math.round(item.minutesToRecovery),
          location: item.recoveryLocation
        },
        player1: item.players?.[0] || '-',
        player2: item.players?.[1] || '-',
        player3: item.players?.[2] || '-',
        player4: item.players?.[3] || '-',
        player5: item.players?.[4] || '-',
        player6: item.players?.[5] || '-'
      };
    }
    
    // Handle current API structure
    const recoveryTime = item.recovery && typeof item.recovery.time === 'number' ? 
      Math.round(parseFloat(item.recovery.time)) : 
      calculateRecoveryTime(item.time, item.recovery?.time);
    
    // Format disruptor alert status
    const alertStatus = item.disruptorAlert === 'Received' || item.disruptorAlert === '-' ? 
      item.disruptorAlert : 
      formatDisruptorAlertStatus(item.disruptorAlert);
    
    // Map intervention notes to text1, text2, text3 for display
    const interventionNotes = item.interventions?.notes || [];
    
    return {
      ...item,
      // Ensure endtime is properly mapped (API uses endTime with capital T)
      endtime: item.endTime || item.endtime || '-',
      
      // Map _id to roundId (API returns _id as the identifier)
      roundId: item.roundId || item._id,
      
      // Map players array to individual player fields
      player1: item.players?.[0] || '-',
      player2: item.players?.[1] || '-',
      player3: item.players?.[2] || '-',
      player4: item.players?.[3] || '-',
      player5: item.players?.[4] || '-',
      player6: item.players?.[5] || '-',
      
      // Map intervention notes
      interventions: {
        ...item.interventions,
        text1: interventionNotes[0] || '-',
        text2: interventionNotes[1] || '-',
        text3: interventionNotes[2] || '-',
        notes: interventionNotes
      },
      
      recovery: {
        ...item.recovery,
        time: recoveryTime
      },
      disruptorAlert: alertStatus
    };
  });
};

/**
 * Format data for CSV export
 * @param {Array} data - Processed pace disruptors data
 * @returns {Array} - Data formatted for CSV export
 */
export const formatDataForCsvExport = (data) => {
  if (!data || !Array.isArray(data)) return [];
  
  return data.map(item => {
    return {
      'Tag': item.tag || '',
      'Location': item.location || item.disruptorLocation || '',
      'Date': item.date || '',
      'Hole': item.hole || item.startHole || '',
      'TeeTime': item.teetime || '',
      'EndTime': item.endtime || item.endTime || '',
      'Time': item.time || item.timeOfDisruptor || '',
      'RecoveryTime': item.recovery?.time ?? item.minutesToRecovery ?? '',
      'RecoveryLocation': item.recovery?.location || item.recoveryLocation || '',
      'Player 1': item.player1 || item.players?.[0] || '',
      'Player 2': item.player2 || item.players?.[1] || '',
      'Player 3': item.player3 || item.players?.[2] || '',
      'Player 4': item.player4 || item.players?.[3] || '',
      'Player 5': item.player5 || item.players?.[4] || '',
      'Player 6': item.player6 || item.players?.[5] || '',
      'InterventionTime': item.interventions?.timeOfFirst || item.timeOfFirstIntervention || '',
      'InterventionUser': item.interventions?.user || item.username || '',
      'Intervention 1': item.interventions?.text1 || item.interventions?.notes?.[0] || '',
      'Intervention 2': item.interventions?.text2 || item.interventions?.notes?.[1] || '',
      'DisruptorAlert': item.disruptorAlert || ''
    };
  });
};
