import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface IDailyTracker extends Document {
  date: Date;
  hoursWorked: number;
  outreachCount: number;
  connectsSpent: number;
  dailyWins: string;
  tomorrowFix: string;
}

export interface IContentPipeline extends Document {
  title: string;
  platform: 'Devketers' | 'Freelance' | 'Personal Journey' | 'Sunday Detour';
  language: 'English' | 'Urdu';
  status: 'Ideation' | 'Scripted' | 'Shooting' | 'Editing' | 'Published';
  publishDate: Date;
  script?: string;
}

export interface IClientHub extends Document {
  clientName: string;
  leadSource: 'Direct EU/AUS' | 'Upwork';
  valueUSD: number;
  frontendDev: 'Me' | 'Zain';
  backendDev: 'Me' | 'Annie';
  maintenanceHandedOff: boolean;
  status: 'Pitching' | 'In Progress' | 'Delivered' | 'Retainer';
  description?: string;
}

export interface IMVPForge extends Document {
  projectName: string;
  problemSolved: string;
  techStack: string[];
  status: 'Scoping' | 'Building' | 'Launched' | 'Evaluating';
  details?: string;
}

export interface IDailyTask extends Document {
  text: string;
  completed: boolean;
}

export interface IExpense extends Document {
  title: string;
  amountPKR: number;
  category: string;
  date: Date;
}

const DailyTrackerSchema = new Schema<IDailyTracker>({
  date: { type: Date, required: true },
  hoursWorked: { type: Number, required: true },
  outreachCount: { type: Number, required: true },
  connectsSpent: { type: Number, required: true },
  dailyWins: { type: String },
  tomorrowFix: { type: String }
}, { timestamps: true });

const ContentPipelineSchema = new Schema<IContentPipeline>({
  title: { type: String, required: true },
  platform: { type: String, enum: ['Devketers', 'Freelance', 'Personal Journey', 'Sunday Detour'], required: true },
  language: { type: String, enum: ['English', 'Urdu'], required: true },
  status: { type: String, enum: ['Ideation', 'Scripted', 'Shooting', 'Editing', 'Published'], required: true },
  publishDate: { type: Date },
  script: { type: String }
}, { timestamps: true });

const ClientHubSchema = new Schema<IClientHub>({
  clientName: { type: String, required: true },
  leadSource: { type: String, enum: ['Direct EU/AUS', 'Upwork'], required: true },
  valueUSD: { type: Number, required: true },
  frontendDev: { type: String, enum: ['Me', 'Zain'], required: true },
  backendDev: { type: String, enum: ['Me', 'Annie'], required: true },
  maintenanceHandedOff: { type: Boolean, default: false },
  status: { type: String, enum: ['Pitching', 'In Progress', 'Delivered', 'Retainer'], required: true },
  description: { type: String }
}, { timestamps: true });

const MVPForgeSchema = new Schema<IMVPForge>({
  projectName: { type: String, required: true },
  problemSolved: { type: String, required: true },
  techStack: [{ type: String }],
  status: { type: String, enum: ['Scoping', 'Building', 'Launched', 'Evaluating'], required: true },
  details: { type: String }
}, { timestamps: true });

const DailyTaskSchema = new Schema<IDailyTask>({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false }
}, { timestamps: true });

const ExpenseSchema = new Schema<IExpense>({
  title: { type: String, required: true },
  amountPKR: { type: Number, required: true },
  category: { type: String, default: 'General' },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

export const DailyTracker: Model<IDailyTracker> = models.DailyTracker || mongoose.model<IDailyTracker>('DailyTracker', DailyTrackerSchema);
export const ContentPipeline: Model<IContentPipeline> = models.ContentPipeline || mongoose.model<IContentPipeline>('ContentPipeline', ContentPipelineSchema);
export const ClientHub: Model<IClientHub> = models.ClientHub || mongoose.model<IClientHub>('ClientHub', ClientHubSchema);
export const MVPForge: Model<IMVPForge> = models.MVPForge || mongoose.model<IMVPForge>('MVPForge', MVPForgeSchema);
export const DailyTask: Model<IDailyTask> = models.DailyTask || mongoose.model<IDailyTask>('DailyTask', DailyTaskSchema);
export const Expense: Model<IExpense> = models.Expense || mongoose.model<IExpense>('Expense', ExpenseSchema);
