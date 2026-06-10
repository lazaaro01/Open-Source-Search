import { Controller, Get, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { IssuesService } from './issues.service';
import { GoodFirstIssuesQueryDto } from './dto/good-first-issues-query.dto';
import { IssueResponseDto } from './dto/issue-response.dto';

@ApiTags('Issues')
@Controller('issues')
export class IssuesController {
  constructor(private readonly issuesService: IssuesService) {}

  @Get('good-first')
  @ApiOperation({ summary: 'Search for good first issues by language' })
  @ApiQuery({ name: 'language', required: false, example: 'typescript' })
  @ApiResponse({ status: 200, type: [IssueResponseDto] })
  findGoodFirst(
    @Query() query: GoodFirstIssuesQueryDto,
  ): Promise<IssueResponseDto[]> {
    return this.issuesService.findGoodFirst(query.language || '');
  }
}
