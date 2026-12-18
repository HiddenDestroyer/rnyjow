// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Module } from "@nestjs/common";
import { QuotesService } from "./quotes.service";
import { MarketModule } from "../market/market.module";

@Module({
  imports: [MarketModule],
  providers: [QuotesService],
  exports: [QuotesService]
})
export class QuotesModule {}
