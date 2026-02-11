import { Global, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { KnexModule } from 'nestjs-knex';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { ScheduleModule } from '@nestjs/schedule';

import { OrganizationsModule } from './organizations/organizations.module';
import { UserModule } from './users/users.module';
import { SubscribersModule } from './subscribers/subscribers.module';
import { ListsModule } from './lists/lists.module';
import { CampaignsModule } from './campaigns/campaigns.module';
import { ClickStatsModule } from './click_stats/click_stats.module';
import { AuthModule } from './auth/auth.module';
import { EmailModule } from './email/email.module';
import { TasksModule } from './tasks/task.module';

import { Campaign } from './campaigns/entities/campaign.entity';
import { List } from './lists/entities/list.entity';
import { ClickStat } from './click_stats/entities/click_stat.entity';
import { Organization } from './organizations/entities/organization.entity';
import { Subscriber } from './subscribers/entities/subscriber.entity';
import { Email } from './email/entities/email.entity';
import { User } from './users/entities/user.entity';
import { Link } from './click_stats/entities/link.entity';
import { HealthModule } from './health/health.module';
import { TrackerModule } from './tracker/tracker.module';
import { TrackedLink } from './tracker/tracked_link.entity';
import { TrackerEvent } from './tracker/tracker_event.entity';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const dbType = config.get<string>('DB_TYPE', 'postgres');
        console.log('DB_TYPE from config:', dbType);
        console.log('All env vars:', config);
        
        if (dbType === 'sqlite') {
          console.log('Using SQLite configuration');
          return {
            type: 'sqlite',
            database: config.get<string>('SQLITE_DATABASE', './newsletter.db'),
            entities: [
              Campaign,
              ClickStat,
              List,
              Organization,
              Subscriber,
              User,
              Email,
              Link,
              TrackedLink,
              TrackerEvent,
            ],
            synchronize: true,
            logging: true,
          };
        }
        
        console.log('Using PostgreSQL configuration');
        return {
          type: 'postgres',
          host: config.get<string>('POSTGRES_HOST'),
          port: Number(config.get<number>('POSTGRES_PORT')),
          username: config.get<string>('POSTGRES_USER'),
          password: config.get<string>('POSTGRES_PASSWORD'),
          database: config.get<string>('POSTGRES_DB'),
          entities: [
            Campaign,
            ClickStat,
            List,
            Organization,
            Subscriber,
            User,
            Email,
            Link,
            TrackedLink,
            TrackerEvent,
          ],
          synchronize: true,
          logging: false,
        };
      },
    }),

    KnexModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const dbType = config.get<string>('DB_TYPE', 'postgres');
        
        if (dbType === 'sqlite') {
          return {
            config: {
              client: 'sqlite3',
              connection: {
                filename: config.get<string>('SQLITE_DATABASE', './newsletter.db'),
              },
              useNullAsDefault: true,
            },
          };
        }
        
        return {
          config: {
            client: 'pg',
            connection: {
              host: config.get<string>('POSTGRES_HOST'),
              port: Number(config.get<number>('POSTGRES_PORT')),
              user: config.get<string>('POSTGRES_USER'),
              password: config.get<string>('POSTGRES_PASSWORD'),
              database: config.get<string>('POSTGRES_DB'),
            },
            pool: { min: 2, max: 10 },
          },
        };
      },
    }),

    OrganizationsModule,
    UserModule,
    SubscribersModule,
    ListsModule,
    CampaignsModule,
    ClickStatsModule,
    AuthModule,
    EmailModule,
    ScheduleModule.forRoot(),
    TasksModule,
    HealthModule,
    TrackerModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
